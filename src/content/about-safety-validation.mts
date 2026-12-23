import type { PublicationRecords } from "./records.mts";
import type { SitePage } from "./pages.mts";
import { calculateGalleryMediaApprovalFingerprint } from "./gallery-validation.mts";
import { mediaFileFingerprint } from "./publication-fingerprint.mts";

export function getAboutSafetyBlockers(page: SitePage["aboutSafetyPage"], records: PublicationRecords, mediaDirectory = "public/media"): string[] {
  if (!page) return ["/about-safety requires approved page content."];
  const blockers: string[] = [];
  if ([page.heroHeading, page.heroDescription, page.businessHeading, page.safetyHeading, page.safetyIntroduction,
      page.equipmentHeading, page.faqHeading, page.enquiryHeading, page.enquiryDescription].some((copy) => !copy.trim()) ||
      !page.businessParagraphs.length || page.businessParagraphs.some((copy) => !copy.trim()) ||
      !page.equipmentParagraphs.length || page.equipmentParagraphs.some((copy) => !copy.trim()) ||
      !page.safetyTopics.length || page.safetyTopics.some((topic) => !topic.title.trim() || !topic.detail.trim())) {
    blockers.push("/about-safety requires complete business, safety, equipment and enquiry copy.");
  }
  const requiredSafetyTopics = ["Before your dive.", "Equipment preparation.", "Diver readiness and supervision.", "Weather and sea conditions.", "Emergency preparedness."];
  if (page.safetyTopics.length !== requiredSafetyTopics.length || page.safetyTopics.some((topic, index) => topic.title !== requiredSafetyTopics[index])) {
    blockers.push("/about-safety requires all five approved safety topics in order.");
  }
  if (!page.faqSlugs.length || new Set(page.faqSlugs).size !== page.faqSlugs.length ||
      page.faqSlugs.some((slug) => !records.faqs.some((faq) => faq.slug === slug))) {
    blockers.push("/about-safety requires unique, registered FAQ selections.");
  }
  const instructor = records.instructors.find((record) => record.id === page.instructorId);
  if (!instructor || records.instructors.filter((record) => record.id === page.instructorId).length !== 1) {
    return ["/about-safety requires one uniquely identified featured instructor."];
  }
  if (instructor.contentSource !== "client-supplied" || !instructor.name.trim() || !instructor.role.trim() ||
      !instructor.introductionHeading.trim() || !instructor.biography.length || instructor.biography.some((part) => !part.trim()) ||
      !instructor.qualifications.length || instructor.qualifications.some((part) => !part.trim()) ||
      !instructor.languages.length || instructor.languages.some((part) => !part.trim()) ||
      !instructor.teachingPhilosophy.length || instructor.teachingPhilosophy.some((part) => !part.trim()) ||
      !instructor.closingStatement.trim()) blockers.push(`instructors/${instructor.slug} requires complete client-supplied profile content.`);
  for (const credential of ["identity", "owsi", "currentStatus", "idc", "specialty", "efr"] as const) {
    const status = instructor.credentialVerification[credential];
    if (status !== "verified") blockers.push(`instructors/${instructor.slug} requires independent ${credential} verification.`);
  }
  if (instructor.mediaRightsStatus !== "verified") blockers.push(`instructors/${instructor.slug} requires portrait and supporting photograph publication permission.`);
  if (instructor.certificationLogoSlug && instructor.trademarkAuthorization !== "verified") blockers.push(`instructors/${instructor.slug} requires PADI trademark and logo-use authorization.`);

  const mediaBySlug = new Map(records.galleryMedia.map((media) => [media.slug, media]));
  const requiredMediaSlugs = [page.heroMediaSlug, page.heroMobileMediaSlug, page.storyMediaSlug, page.safetyMediaSlug, page.equipmentMediaSlug,
    instructor.portraitSlug, ...instructor.supportingPhotoSlugs, instructor.certificationLogoSlug]
    .filter((slug): slug is string => Boolean(slug));
  if (!instructor.portraitSlug || instructor.supportingPhotoSlugs.length !== 3) blockers.push(`instructors/${instructor.slug} requires the reserved original portrait and three supporting photographs.`);
  if (new Set(requiredMediaSlugs).size !== requiredMediaSlugs.length) blockers.push("/about-safety has duplicate media selections.");
  for (const slug of requiredMediaSlugs) {
    const media = mediaBySlug.get(slug);
    if (!media || media.kind !== "photo") { blockers.push(`/about-safety requires a registered photograph or logo for ${slug}.`); continue; }
    if (!media.alt.trim() || /pending/i.test(media.alt)) blockers.push(`galleryMedia/${slug} requires accurate alternative text after inspection.`);
    if (media.rights?.status !== "verified" || !media.rights.owner.trim() || !media.rights.evidenceReference.trim()) blockers.push(`galleryMedia/${slug} requires verified usage rights.`);
    if (media.mediaApproval?.status !== "approved") blockers.push(`galleryMedia/${slug} requires separate media publication approval.`);
    try {
      mediaFileFingerprint(media.source, mediaDirectory);
      if (media.mediaApproval?.status === "approved" && media.mediaApproval.revisionFingerprint !== calculateGalleryMediaApprovalFingerprint(media, mediaDirectory)) blockers.push(`galleryMedia/${slug} has a stale media approval fingerprint.`);
    } catch { blockers.push(`galleryMedia/${slug} requires an accessible local file.`); }
  }
  return blockers;
}
