import { homepageFrequentlyAskedQuestions } from "./homepage.mts";
import { sampleDivePackages } from "./packages.mts";
import { packageMedia } from "../config/media.mts";
import { demonstrationDiveSites, diveSiteGalleryRecords } from "./dive-sites.mts";
import { galleryHeroMedia, sampleGalleryMedia } from "./gallery.mts";
import { aboutSafetyFaqs, aboutSafetyMediaRecords, featuredInstructor } from "./about-safety.mts";
import { contactFaqs, contactMediaRecords } from "./contact.mts";
import type {
  CustomerTestimonial,
  DivePackage,
  DiveSite,
  Faq,
  GalleryMedia,
  InstructorProfile,
} from "../types/content.ts";

export type PublicationRecords = {
  readonly divePackages: readonly DivePackage[];
  readonly diveSites: readonly DiveSite[];
  readonly galleryMedia: readonly GalleryMedia[];
  readonly faqs: readonly Faq[];
  readonly instructors: readonly InstructorProfile[];
  readonly testimonials: readonly CustomerTestimonial[];
};

// Add real client records here after verification and written publication approval.
export const publicationRecords: PublicationRecords = {
  divePackages: sampleDivePackages,
  diveSites: demonstrationDiveSites,
  galleryMedia: [...Object.entries(packageMedia).map(([slug, source]) => ({
    kind: "photo" as const, slug, source, title: `Pending package photograph: ${slug}`,
    alt: "Package photograph pending verified description", demonstration: true,
    approval: { status: "draft" as const },
  })), ...diveSiteGalleryRecords, ...galleryHeroMedia, ...sampleGalleryMedia, ...aboutSafetyMediaRecords, ...contactMediaRecords],
  faqs: [...homepageFrequentlyAskedQuestions, ...aboutSafetyFaqs, ...contactFaqs],
  instructors: [featuredInstructor],
  testimonials: [],
};
