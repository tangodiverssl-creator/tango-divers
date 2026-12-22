import { createHash } from "node:crypto";
import type { GalleryMedia } from "../types/content.ts";
import type { PublicationRecords } from "./records.mts";
import type { SitePage } from "./pages.mts";
import { mediaFileFingerprint } from "./publication-fingerprint.mts";

const validCategories = new Set(["underwater", "marine-life", "diving-experiences", "dive-sites", "behind-the-scenes"]);
const approvalReferencePattern = /^[a-z\d][a-z\d._-]{2,79}$/i;
type GalleryPageContent = SitePage["galleryPage"];

export function calculateGalleryMediaApprovalFingerprint(media: GalleryMedia, mediaDirectory = "public/media"): string {
  const paths = [media.source, ...(media.kind === "video" ? [media.poster, media.captions] : [])].filter((path): path is `/media/${string}` => Boolean(path));
  const files = paths.map((path) => ({ path, sha256: mediaFileFingerprint(path, mediaDirectory) }));
  return createHash("sha256").update(JSON.stringify({ slug: media.slug, kind: media.kind, rights: media.rights, files })).digest("hex");
}

export function getGalleryPageBlockers(page: GalleryPageContent, records: PublicationRecords, mediaDirectory = "public/media"): string[] {
  if (!page) return ["/gallery requires gallery page content and media selections."];
  const blockers: string[] = [];
  const bySlug = new Map(records.galleryMedia.map((media) => [media.slug, media]));
  const selectedSlugs = [...page.mediaSlugs, page.heroDesktopSlug, page.heroMobileSlug];
  if (!page.mediaSlugs.length || new Set(selectedSlugs).size !== selectedSlugs.length) blockers.push("/gallery requires unique, nonempty media selections.");
  const ids = new Set<string>();
  const displayOrders = new Set<number>();
  for (const slug of selectedSlugs) {
    const media = bySlug.get(slug);
    if (!media) { blockers.push(`/gallery references missing media ${slug}.`); continue; }
    if (!media.id?.trim() || ids.has(media.id)) blockers.push(`galleryMedia/${slug} requires a unique stable ID.`);
    if (media.id) ids.add(media.id);
    if (page.mediaSlugs.includes(slug)) {
      if (!media.categories?.length || media.categories.some((category) => !validCategories.has(category))) blockers.push(`galleryMedia/${slug} has invalid categories.`);
      if (!Number.isSafeInteger(media.displayOrder) || (media.displayOrder ?? 0) <= 0 || displayOrders.has(media.displayOrder!)) blockers.push(`galleryMedia/${slug} requires a unique display order.`);
      if (media.displayOrder) displayOrders.add(media.displayOrder);
      if (!media.dimensions || !Number.isSafeInteger(media.dimensions.width) || !Number.isSafeInteger(media.dimensions.height) || media.dimensions.width <= 0 || media.dimensions.height <= 0) blockers.push(`galleryMedia/${slug} has invalid dimensions.`);
    }
    if (media.kind === "photo" && (!media.alt.trim() || /pending/i.test(media.alt))) blockers.push(`galleryMedia/${slug} requires factual alternative text.`);
    if (media.kind === "video") {
      if (!media.poster) blockers.push(`galleryMedia/${slug} requires a video poster.`);
      if (!Number.isFinite(media.durationSeconds) || (media.durationSeconds ?? 0) <= 0 || !media.description?.trim()) blockers.push(`galleryMedia/${slug} requires verified duration and a descriptive video alternative.`);
      if (media.audioStatus !== "silent" && !media.captions) blockers.push(`galleryMedia/${slug} requires captions for meaningful or unreviewed audio.`);
    }
    if (media.stockProvenance && (media.stockProvenance.temporary !== true ||
      !(media.stockProvenance.platform === "Unsplash" ? /^https:\/\/unsplash\.com\/photos\//.test(media.stockProvenance.sourcePageUrl) && media.stockProvenance.licenseUrl === "https://unsplash.com/license" :
        /^https:\/\/www\.pexels\.com\/(?:photo|video)\//.test(media.stockProvenance.sourcePageUrl) && media.stockProvenance.licenseUrl === "https://www.pexels.com/license/") ||
      !media.stockProvenance.creator.trim() ||
      !/^\d{4}-\d{2}-\d{2}$/.test(media.stockProvenance.downloadDate) || !media.stockProvenance.originalFilename.trim() ||
      !media.stockProvenance.usageRestrictions.trim())) blockers.push(`galleryMedia/${slug} requires valid stock provenance.`);
    if (media.relatedDiveSiteSlug && !records.diveSites.some((site) => site.slug === media.relatedDiveSiteSlug && !site.demonstration)) blockers.push(`galleryMedia/${slug} has an unverified dive-site relationship.`);
    if (media.relatedPackageSlug && !records.divePackages.some((divePackage) => divePackage.slug === media.relatedPackageSlug && !divePackage.demonstration)) blockers.push(`galleryMedia/${slug} has an unverified package relationship.`);
    if (media.rights?.status !== "verified" || !media.rights.owner.trim() || !media.rights.evidenceReference.trim()) blockers.push(`galleryMedia/${slug} requires verified usage rights.`);
    if (media.mediaApproval?.status !== "approved") blockers.push(`galleryMedia/${slug} requires separate media publication approval.`);
    if (media.mediaApproval?.status === "approved" && !approvalReferencePattern.test(media.mediaApproval.approvalReference)) blockers.push(`galleryMedia/${slug} needs a valid media approval reference.`);
    try {
      const fingerprint = calculateGalleryMediaApprovalFingerprint(media, mediaDirectory);
      if (media.mediaApproval?.status === "approved" && media.mediaApproval.revisionFingerprint !== fingerprint) blockers.push(`galleryMedia/${slug} has a stale media approval fingerprint.`);
    } catch { blockers.push(`galleryMedia/${slug} requires available, accessible local media files.`); }
  }
  return blockers;
}
