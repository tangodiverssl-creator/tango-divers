import { readdirSync } from "node:fs";
import { join } from "node:path";
import { requiredSitePaths, sitePages, type SitePage } from "./pages.mts";
import { calculatePublicationFingerprint } from "./publication-fingerprint.mts";
import { publicationRecords, type PublicationRecords } from "./records.mts";
import { getHomepageBlockers } from "./homepage-validation.mts";
import { siteAssets, getSiteAssetBlockers, getPublicInventoryBlockers, type SiteAssets } from "./site-assets.mts";
import { getLocalMapBlockers } from "../config/map-provider.mts";
import { getGalleryPageBlockers } from "./gallery-validation.mts";
import { getAboutSafetyBlockers } from "./about-safety-validation.mts";
import { getContactBlockers } from "./contact-validation.mts";
import { businessConfig, type BusinessConfig } from "../config/business.mts";

type PublicationContent = Parameters<typeof calculatePublicationFingerprint>[1];

const approvalReferencePattern = /^[a-z\d][a-z\d._-]{2,79}$/i;
const slugPattern = /^[a-z\d]+(?:-[a-z\d]+)*$/;
const staticPagePattern = /^\/(?:[a-z\d-]+(?:\/[a-z\d-]+)*)?$/;
const requiredCollections = ["divePackages", "diveSites", "galleryMedia"] as const;

function findAppPages(directory: string, pathname = ""): string[] {
  const routes: string[] = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isFile() && /^page\.[jt]sx?$/.test(entry.name)) {
      routes.push(pathname || "/");
    }
    if (entry.isDirectory() && !entry.name.startsWith("_")) {
      const routeSegment = /^\([^)]+\)$/.test(entry.name) ? pathname : `${pathname}/${entry.name}`;
      routes.push(...findAppPages(join(directory, entry.name), routeSegment));
    }
  }
  return routes;
}

function checkApproval(
  contentIdentifier: string,
  record: PublicationContent,
  mediaDirectory: string,
  blockers: string[],
): void {
  const { approval } = record;
  if (approval.status !== "approved") {
    blockers.push(`${contentIdentifier} requires written publication approval.`);
    return;
  }
  if (!approvalReferencePattern.test(approval.approvalReference)) {
    blockers.push(`${contentIdentifier} needs a valid approval reference.`);
  }
  try {
    if (calculatePublicationFingerprint(contentIdentifier, record, mediaDirectory) !== approval.revisionFingerprint) {
      blockers.push(`${contentIdentifier} has a missing or stale approval fingerprint. Review the current revision.`);
    }
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    blockers.push(`${contentIdentifier}: ${error.message}`);
  }
}

export function getLaunchBlockers({
  pages = sitePages,
  records = publicationRecords,
  appDirectory = "src/app",
  mediaDirectory = "public/media",
  assets = siteAssets,
  publicDirectory = "public",
  business = businessConfig,
}: {
  pages?: Readonly<Record<string, SitePage>>;
  records?: PublicationRecords;
  appDirectory?: string;
  mediaDirectory?: string;
  assets?: SiteAssets;
  publicDirectory?: string;
  business?: BusinessConfig;
} = {}): string[] {
  const blockers: string[] = [
    ...getSiteAssetBlockers(assets, publicDirectory),
    ...getPublicInventoryBlockers(assets, records, publicDirectory),
    ...getHomepageBlockers(pages["/"]?.homepage, records),
    ...(pages["/explore-dive-sites"]?.diveSitesPage ? getLocalMapBlockers(undefined, publicDirectory) : []),
    ...getGalleryPageBlockers(pages["/gallery"]?.galleryPage, records, mediaDirectory),
    ...getAboutSafetyBlockers(pages["/about-safety"]?.aboutSafetyPage, records, mediaDirectory),
    ...getContactBlockers(pages["/contact"]?.contactPage, records, business, mediaDirectory),
  ];
  const appPages = new Set<string>();
  for (const pathname of findAppPages(appDirectory)) {
    if (!staticPagePattern.test(pathname) || !Object.hasOwn(pages, pathname)) {
      blockers.push(`${pathname} is an unregistered or unsupported App Router page.`);
    }
    if (appPages.has(pathname)) blockers.push(`${pathname} has duplicate App Router pages.`);
    appPages.add(pathname);
  }
  for (const pathname of requiredSitePaths) {
    if (!Object.hasOwn(pages, pathname)) blockers.push(`${pathname} is missing from the required page registry.`);
  }

  for (const [pathname, page] of Object.entries(pages)) {
    if (!appPages.has(pathname)) blockers.push(`${pathname} is registered but has no App Router page.`);
    if (!page.title.trim() || !page.description.trim() ||
        !page.paragraphs.length || page.paragraphs.some((paragraph) => !paragraph.trim())) {
      blockers.push(`${pathname} requires a title, description and nonblank page copy.`);
    }
    checkApproval(pathname, page, mediaDirectory, blockers);
  }

  for (const collectionName of requiredCollections) {
    if (!records[collectionName].length) {
      blockers.push(`${collectionName} requires at least one production record.`);
    }
  }

  const mediaBySlug = new Map(records.galleryMedia.map((media) => [media.slug, media]));
  for (const [collectionName, collection] of Object.entries<PublicationRecords[keyof PublicationRecords]>(records)) {
    const uniqueSlugs = new Set<string>();
    for (const record of collection) {
      const identifier = `${collectionName}/${record.slug}`;
      if (record.demonstration) blockers.push(`${identifier} is demonstration content and cannot be published.`);
      if (!slugPattern.test(record.slug)) blockers.push(`${identifier} has an invalid slug.`);
      if (uniqueSlugs.has(record.slug)) blockers.push(`${identifier} has a duplicate slug.`);
      uniqueSlugs.add(record.slug);
      checkApproval(identifier, record, mediaDirectory, blockers);
    }
  }

  const packageDisplayOrders = new Set<number>();
  for (const record of records.divePackages) {
    if (!record.name.trim() || !record.description.trim() ||
        !record.inclusions.length || record.inclusions.some((inclusion) => !inclusion.trim())) {
      blockers.push(`divePackages/${record.slug} requires a name, description and inclusions.`);
    }
    if (record.price?.kind === "fixed" &&
        (!Number.isFinite(record.price.amount) || record.price.amount < 0 || !/^[A-Z]{3}$/.test(record.price.currency))) {
      blockers.push(`divePackages/${record.slug} has an invalid fixed price or currency code.`);
    }
    for (const [audience, price, currency] of [
      ["international", record.internationalPrice, "USD"],
      ["local", record.localPrice, "LKR"],
    ] as const) {
      if (price?.kind === "fixed" &&
          (!Number.isSafeInteger(price.amount) || price.amount < 0 || price.currency !== currency)) {
        blockers.push(`divePackages/${record.slug} has an invalid ${audience} price.`);
      }
    }
    if (record.experienceDurationMinutes !== undefined &&
        (!Number.isSafeInteger(record.experienceDurationMinutes) || record.experienceDurationMinutes <= 0)) {
      blockers.push(`divePackages/${record.slug} has an invalid total experience duration.`);
    }
    if (record.underwaterDurationMinutes !== undefined &&
        (!Number.isSafeInteger(record.underwaterDurationMinutes) || record.underwaterDurationMinutes <= 0 ||
         (record.experienceDurationMinutes !== undefined && record.underwaterDurationMinutes > record.experienceDurationMinutes))) {
      blockers.push(`divePackages/${record.slug} has an invalid underwater duration.`);
    }
    if (record.depthMetres && (!Number.isFinite(record.depthMetres.min) || record.depthMetres.min < 0 ||
        !Number.isFinite(record.depthMetres.max) || record.depthMetres.max < record.depthMetres.min)) {
      blockers.push(`divePackages/${record.slug} has an invalid depth range.`);
    }
    for (const [field, count] of [["dive count", record.diveCount], ["location count", record.locationCount], ["display order", record.displayOrder]] as const) {
      if (count !== undefined && (!Number.isSafeInteger(count) || count <= 0)) blockers.push(`divePackages/${record.slug} has an invalid ${field}.`);
    }
    if (record.specialLocations?.some((location) => !location.name.trim() || location.status !== "verified")) {
      blockers.push(`divePackages/${record.slug} has unverified or blank special locations.`);
    }
    if (record.specialLocations && record.locationCount !== undefined && record.specialLocations.length !== record.locationCount) {
      blockers.push(`divePackages/${record.slug} location count does not match its locations.`);
    }
    if (record.mediaSlugs.length === 0) blockers.push(`divePackages/${record.slug} requires a cover media reference.`);
    for (const mediaSlug of record.mediaSlugs) {
      if (mediaBySlug.get(mediaSlug)?.kind !== "photo") blockers.push(`divePackages/${record.slug} requires a registered photo for ${mediaSlug}.`);
    }
    if (record.displayOrder !== undefined) {
      if (packageDisplayOrders.has(record.displayOrder)) blockers.push(`divePackages/${record.slug} has a duplicate display order.`);
      packageDisplayOrders.add(record.displayOrder);
    }
  }
  const siteIds = new Set<string>();
  for (const record of records.diveSites) {
    if (!record.name.trim() || !record.description.trim()) {
      blockers.push(`diveSites/${record.slug} requires a name and description.`);
    }
    if (record.coordinates && (!Number.isFinite(record.coordinates.latitude) ||
        Math.abs(record.coordinates.latitude) > 90 || !Number.isFinite(record.coordinates.longitude) ||
        Math.abs(record.coordinates.longitude) > 180)) {
      blockers.push(`diveSites/${record.slug} has invalid coordinate ranges.`);
    }
    if (record.id) {
      if (siteIds.has(record.id)) blockers.push(`diveSites/${record.slug} has a duplicate ID.`);
      siteIds.add(record.id);
    } else blockers.push(`diveSites/${record.slug} requires a stable ID.`);
    if (record.coordinateStatus !== "verified" || !record.coordinates) blockers.push(`diveSites/${record.slug} requires verified coordinates before publication.`);
    if (record.schematicPosition && (!Number.isFinite(record.schematicPosition.x) || record.schematicPosition.x < 0 || record.schematicPosition.x > 100 || !Number.isFinite(record.schematicPosition.y) || record.schematicPosition.y < 0 || record.schematicPosition.y > 100)) blockers.push(`diveSites/${record.slug} has invalid schematic position.`);
    if (record.depthMetres && (!Number.isFinite(record.depthMetres.min) || record.depthMetres.min < 0 ||
        !Number.isFinite(record.depthMetres.max) || record.depthMetres.max < record.depthMetres.min)) {
      blockers.push(`diveSites/${record.slug} has an invalid depth range.`);
    }
    if (record.videoMediaSlug && mediaBySlug.get(record.videoMediaSlug)?.kind !== "video") blockers.push(`diveSites/${record.slug} requires a registered video reference.`);
    for (const packageSlug of record.relatedPackageSlugs ?? []) if (!records.divePackages.some((divePackage) => divePackage.slug === packageSlug)) blockers.push(`diveSites/${record.slug} references missing dive package ${packageSlug}.`);
    if (!record.mediaSlugs.length || record.mediaSlugs.some((slug) => mediaBySlug.get(slug)?.kind !== "photo")) blockers.push(`diveSites/${record.slug} requires registered photographs.`);
  }
  for (const divePackage of records.divePackages) for (const location of divePackage.specialLocations ?? []) if (location.siteSlug && !records.diveSites.some((site) => site.slug === location.siteSlug)) blockers.push(`divePackages/${divePackage.slug} references missing dive site ${location.siteSlug}.`);
  for (const [collectionName, collection] of [
    ["divePackages", records.divePackages], ["diveSites", records.diveSites],
  ] as const) {
    for (const record of collection) {
      for (const mediaSlug of record.mediaSlugs) {
        if (!mediaBySlug.has(mediaSlug)) {
          blockers.push(`${collectionName}/${record.slug} references missing gallery media ${mediaSlug}.`);
        }
      }
    }
  }
  for (const media of records.galleryMedia) {
    if (!media.title.trim() || (media.kind === "photo" && !media.alt.trim())) {
      blockers.push(`galleryMedia/${media.slug} requires a title and alt text for photos.`);
    }
  }
  for (const record of records.faqs) {
    if (!record.question.trim() || !record.answer.trim()) {
      blockers.push(`faqs/${record.slug} requires a question and answer.`);
    }
  }
  for (const record of records.instructors) {
    if (!record.name.trim() || !record.role.trim() || !record.bio.trim() ||
        record.qualifications.some((qualification) => !qualification.trim())) {
      blockers.push(`instructors/${record.slug} requires a name, role and bio; supplied qualifications must be nonblank.`);
    }
    if (record.portraitSlug !== undefined && mediaBySlug.get(record.portraitSlug)?.kind !== "photo") {
      blockers.push(`instructors/${record.slug} must reference an existing gallery photo as the portrait.`);
    }
  }
  for (const record of records.testimonials) {
    if (!record.quote.trim() || !record.attribution.trim()) {
      blockers.push(`testimonials/${record.slug} requires a quote and attribution.`);
    }
    if (record.portraitSlug && mediaBySlug.get(record.portraitSlug)?.kind !== "photo") blockers.push(`testimonials/${record.slug} requires an existing portrait photo.`);
    if (record.rating !== undefined && (!Number.isFinite(record.rating) || record.rating < 1 || record.rating > 5 || !record.sourceUrl)) blockers.push(`testimonials/${record.slug} requires a genuine sourced rating from 1 to 5.`);
    if (record.sourceUrl) {
      try {
        const sourceUrl = new URL(record.sourceUrl);
        if (sourceUrl.protocol !== "https:" || sourceUrl.username || sourceUrl.password) throw new Error("Invalid source");
      } catch { blockers.push(`testimonials/${record.slug} requires a safe HTTPS source URL.`); }
    }
    if (record.reviewDate && (!/^\d{4}-\d{2}-\d{2}$/.test(record.reviewDate) || !Number.isFinite(Date.parse(record.reviewDate)))) blockers.push(`testimonials/${record.slug} requires an ISO review date.`);
  }
  return blockers;
}

export function assertLaunchReady(): void {
  const blockers = getLaunchBlockers();
  if (blockers.length > 0) {
    throw new Error(`Production content approval failed:\n- ${blockers.join("\n- ")}`);
  }
}
