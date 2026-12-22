import type { HomepageContent } from "./homepage.mts";
import type { PublicationRecords } from "./records.mts";

export function getHomepageBlockers(homepage: HomepageContent | undefined, records: PublicationRecords): string[] {
  if (!homepage) return ["/ requires registered homepage content."];
  const blockers: string[] = [];
  const requirePhoto = (slug: string) => {
    if (!records.galleryMedia.some((media) => media.slug === slug && media.kind === "photo")) {
      blockers.push(`Homepage references missing photo ${slug}.`);
    }
  };
  // Every displayed selection resolves through the existing approved catalog;
  // absent records must never fall back to demonstration content in production.
  requirePhoto(homepage.introduction.mediaSlug);
  requirePhoto(homepage.explorer.mediaSlug);
  if (homepage.explorer.featuredSiteSlug && !records.diveSites.some((site) => site.slug === homepage.explorer.featuredSiteSlug)) blockers.push(`Homepage references missing dive site ${homepage.explorer.featuredSiteSlug}.`);
  if (homepage.enquiry.mediaSlug) requirePhoto(homepage.enquiry.mediaSlug);
  if (homepage.gallery.mediaSlugs.length !== 3) blockers.push("Homepage requires exactly three featured gallery photos.");
  if (new Set(homepage.gallery.mediaSlugs).size !== homepage.gallery.mediaSlugs.length) blockers.push("Homepage gallery photos must be unique.");
  homepage.gallery.mediaSlugs.forEach(requirePhoto);
  if (!homepage.experiences.slugs.length) blockers.push("Homepage requires featured dive experiences.");
  for (const slug of homepage.experiences.slugs) {
    const experience = records.divePackages.find((record) => record.slug === slug);
    if (!experience) blockers.push(`Homepage references missing dive package ${slug}.`);
    else if (experience.featuredOnHomepage === false) blockers.push(`Homepage package ${slug} is not marked for featuring.`);
    else if (!experience.mediaSlugs.length) blockers.push(`Homepage package ${slug} requires a photo.`);
    else requirePhoto(experience.mediaSlugs[0]);
  }
  if (!homepage.faq.slugs.length) blockers.push("Homepage requires frequently asked questions.");
  for (const slug of homepage.faq.slugs) {
    if (!records.faqs.some((faq) => faq.slug === slug)) blockers.push(`Homepage references missing FAQ ${slug}.`);
  }
  function inspectCopy(value: unknown) {
    if (typeof value === "string" && !value.trim()) blockers.push("Homepage contains blank copy or a blank selection.");
    if (value && typeof value === "object") Object.values(value).forEach(inspectCopy);
  }
  inspectCopy(homepage);
  return blockers;
}
