import { createHash } from "node:crypto";
import type { businessConfig } from "../config/business.mts";
import { isValidGoogleMapEmbedUrl } from "../config/google-map-embed.mts";
import { calculateGalleryMediaApprovalFingerprint } from "./gallery-validation.mts";
import { mediaFileFingerprint } from "./publication-fingerprint.mts";
import type { PublicationRecords } from "./records.mts";
import type { SitePage } from "./pages.mts";

type Business = typeof businessConfig;

function safeHttps(value: string | null, hostname: string): boolean {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === hostname && !url.username && !url.password;
  } catch { return false; }
}

// Google Maps can include unrelated camera-center coordinates. Read only the destination pin fields.
export function extractGoogleMapsPin(resolvedUrl: string | null): { latitude: number; longitude: number } | null {
  if (!resolvedUrl || !safeHttps(resolvedUrl, "www.google.com")) return null;
  const match = new URL(resolvedUrl).pathname.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
  if (!match) return null;
  const latitude = Number(match[1]), longitude = Number(match[2]);
  return Number.isFinite(latitude) && Number.isFinite(longitude) && Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180 ? { latitude, longitude } : null;
}

export function calculateBusinessLocationFingerprint(business: Business): string {
  const location = { ...business.mapLocation, approval: undefined, embedApproval: undefined };
  return createHash("sha256").update(JSON.stringify({ location, displayLocation: business.displayLocation, directionsUrl: business.directionsUrl })).digest("hex");
}

export function calculateBusinessContactFingerprint(business: Business): string {
  return createHash("sha256").update(JSON.stringify({ name: business.name, telephone: business.telephone,
    telephoneDisplay: business.telephoneDisplay, whatsappNumber: business.whatsappNumber, email: business.email,
    socialLinks: business.socialLinks })).digest("hex");
}

export function getContactBlockers(page: SitePage["contactPage"], records: PublicationRecords, business: Business, mediaDirectory = "public/media"): string[] {
  if (!page) return ["/contact requires approved page content."];
  const blockers: string[] = [];
  const copy = [page.heroHeading, page.heroDescription, page.introductionHeading, page.introductionDescription, page.whatsappGuidance,
    page.formHeading, page.formDescription, page.formDisclosure, page.formMessageIntroduction, page.formMessageClosing,
    page.mapHeading, page.mapDescription, page.socialHeading, page.faqHeading, page.finalHeading, page.finalDescription];
  if (copy.some((part) => !part.trim())) blockers.push("/contact requires complete page copy.");
  if (page.formSubjectOptions.length !== 6 || new Set(page.formSubjectOptions).size !== 6 || !page.formSubjectOptions.includes("General enquiry")) blockers.push("/contact requires six valid enquiry subjects.");
  const selected = [page.heroDesktopSlug, page.heroMobileSlug];
  if (new Set(selected).size !== 2) blockers.push("/contact requires distinct desktop and mobile hero records.");
  for (const slug of selected) {
    const media = records.galleryMedia.find((record) => record.slug === slug);
    if (!media || media.kind !== "photo") { blockers.push(`/contact requires registered photo ${slug}.`); continue; }
    if (!media.stockProvenance?.sourcePageUrl || !media.stockProvenance.licenseUrl) blockers.push(`galleryMedia/${slug} requires stock source and licence evidence.`);
    if (media.rights?.status !== "verified") blockers.push(`galleryMedia/${slug} requires verified publication rights.`);
    if (media.mediaApproval?.status !== "approved") blockers.push(`galleryMedia/${slug} requires separate media publication approval.`);
    try {
      mediaFileFingerprint(media.source, mediaDirectory);
      if (media.mediaApproval?.status === "approved" && media.mediaApproval.revisionFingerprint !== calculateGalleryMediaApprovalFingerprint(media, mediaDirectory)) blockers.push(`galleryMedia/${slug} has a stale media approval fingerprint.`);
    } catch { blockers.push(`galleryMedia/${slug} requires an accessible local file.`); }
  }
  if (page.faqSlugs.length !== 4 || new Set(page.faqSlugs).size !== 4 || page.faqSlugs.some((slug) => !records.faqs.some((faq) => faq.slug === slug))) blockers.push("/contact requires four unique registered FAQs.");
  if (!business.name.trim() || !business.location.trim() || !business.displayLocation.trim() || !/^\+[1-9]\d{1,14}$/.test(business.telephone) ||
      !/^\+[1-9]\d{1,14}$/.test(business.whatsappNumber) || !/^\S+@\S+\.\S+$/.test(business.email)) blockers.push("Contact business methods require valid centralized details.");
  for (const [platform, social] of Object.entries(business.socialLinks)) {
    if (!social.url) continue;
    try {
      const url = new URL(social.url);
      if (url.protocol !== "https:" || url.username || url.password || !url.hostname) blockers.push(`Contact ${platform} requires a valid HTTPS destination.`);
    } catch { blockers.push(`Contact ${platform} requires a valid HTTPS destination.`); }
  }
  if (business.contactMethodsApproval.status !== "approved") blockers.push("Contact methods and social destinations require written, fingerprint-bound publication approval.");
  else if (!/^[a-z\d][a-z\d._-]{2,79}$/i.test(business.contactMethodsApproval.approvalReference) ||
    business.contactMethodsApproval.revisionFingerprint !== calculateBusinessContactFingerprint(business)) blockers.push("Contact methods and social destinations approval is stale.");
  const location = business.mapLocation;
  if (!safeHttps(location.originalUrl, "maps.app.goo.gl") || !safeHttps(location.resolvedUrl, "www.google.com") || business.directionsUrl !== location.originalUrl) blockers.push("Contact directions require the reviewed HTTPS Google Maps URLs.");
  const destinationPin = extractGoogleMapsPin(location.resolvedUrl);
  if (!destinationPin || location.latitude === null || location.longitude === null || Math.abs(destinationPin.latitude - location.latitude) > 0.000001 || Math.abs(destinationPin.longitude - location.longitude) > 0.000001) blockers.push("Contact business coordinates must match the resolved destination pin, not the map camera center.");
  if (location.latitude === null || location.longitude === null || !Number.isFinite(location.latitude) || !Number.isFinite(location.longitude) ||
      Math.abs(location.latitude) > 90 || Math.abs(location.longitude) > 180) blockers.push("Contact business marker requires valid client-confirmed coordinates.");
  if (!isValidGoogleMapEmbedUrl(location.embedUrl, location.latitude, location.longitude)) blockers.push("Contact Google Maps embed requires a reviewed Share-generated HTTPS URL matching the destination coordinates.");
  if (location.embedLoadMode !== "automatic-lazy") blockers.push("Contact Google Maps loading mode requires review and approval.");
  if (location.embedApproval.status !== "approved") blockers.push("Contact third-party map integration requires written publication approval.");
  else if (!/^[a-z\d][a-z\d._-]{2,79}$/i.test(location.embedApproval.approvalReference) || location.embedApproval.revisionFingerprint !== calculateBusinessLocationFingerprint(business)) blockers.push("Contact map integration approval reference or fingerprint is stale.");
  if (!location.coordinateSource.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(location.verifiedOn) || location.verificationStatus !== "verified") blockers.push("Contact business coordinates require independent/client verification before publication.");
  if (location.approval.status !== "approved") blockers.push("Contact business location requires written, fingerprint-bound publication approval.");
  else if (!/^[a-z\d][a-z\d._-]{2,79}$/i.test(location.approval.approvalReference) || location.approval.revisionFingerprint !== calculateBusinessLocationFingerprint(business)) blockers.push("Contact business location approval reference or fingerprint is stale.");
  return blockers;
}
