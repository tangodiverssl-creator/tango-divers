import { homepageFrequentlyAskedQuestions } from "./homepage.mts";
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
  divePackages: [],
  diveSites: [],
  galleryMedia: [],
  faqs: homepageFrequentlyAskedQuestions,
  instructors: [],
  testimonials: [],
};
