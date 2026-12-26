import { contactMedia } from "../config/media.mts";
import type { Faq, GalleryMedia } from "../types/content.ts";

export interface ContactPageContent {
  readonly heroHeading: string;
  readonly heroDescription: string;
  readonly introductionHeading: string;
  readonly introductionDescription: string;
  readonly whatsappGuidance: string;
  readonly formHeading: string;
  readonly formDescription: string;
  readonly formDisclosure: string;
  readonly formSubjectOptions: readonly ContactEnquirySubject[];
  readonly formMessageIntroduction: string;
  readonly formMessageClosing: string;
  readonly mapHeading: string;
  readonly mapDescription: string;
  readonly socialHeading: string;
  readonly faqHeading: string;
  readonly finalHeading: string;
  readonly finalDescription: string;
  readonly heroDesktopSlug: string;
  readonly heroMobileSlug: string;
  readonly faqSlugs: readonly string[];
}

export const contactEnquirySubjects = ["General enquiry", "Dive packages", "First-time diving", "Dive site information", "Group enquiry", "Other"] as const;
export type ContactEnquirySubject = (typeof contactEnquirySubjects)[number];

export const contactPageContent: ContactPageContent = {
  heroHeading: "Your next adventure starts with a conversation.",
  heroDescription: "Get in touch with Tango Divers in Tangalle, Sri Lanka.",
  introductionHeading: "Let's plan your dive.",
  introductionDescription: "Whether you're exploring scuba diving for the first time or planning your next underwater experience, get in touch to discuss your options.",
  whatsappGuidance: "Tell us your preferred dates, group size and diving experience. We can discuss the options together.",
  formHeading: "Tell us about your next dive.",
  formDescription: "Have a question or planning your next underwater adventure? Send us your enquiry directly through WhatsApp.",
  formDisclosure: "Your details will be included in a WhatsApp message. Nothing is sent until you confirm it in WhatsApp.",
  formSubjectOptions: contactEnquirySubjects,
  formMessageIntroduction: "I would like to enquire about diving in Tangalle.",
  formMessageClosing: "Thank you!",
  mapHeading: "Find us in Tangalle.",
  mapDescription: "Use the map to explore our location, or open Google Maps for directions.",
  socialHeading: "Follow our adventures.",
  faqHeading: "Questions about getting in touch.",
  finalHeading: "Ready to explore beneath the surface?",
  finalDescription: "Start the conversation with Tango Divers when you're ready.",
  heroDesktopSlug: "contact-hero-desktop",
  heroMobileSlug: "contact-hero-mobile",
  faqSlugs: ["contact-arrange", "contact-before-arrival", "contact-experience", "contact-enquiry-information"],
};

export const contactFaqs: readonly Faq[] = [
  { slug: "contact-arrange", question: "How can I arrange a dive?", answer: "Contact Tango Divers on WhatsApp to discuss available diving experiences, dates and the details of your visit.", approval: { status: "draft" } },
  { slug: "contact-before-arrival", question: "Can I enquire before arriving in Sri Lanka?", answer: "Yes. You can contact Tango Divers before your visit to discuss your preferred dates and diving interests.", approval: { status: "draft" } },
  { slug: "contact-experience", question: "Can I discuss my diving experience beforehand?", answer: "You can share your previous diving experience and any relevant certification information when enquiring about a suitable experience.", approval: { status: "draft" } },
  { slug: "contact-enquiry-information", question: "What information should I include in my enquiry?", answer: "Your preferred dates, number of participants and general diving experience can help start the conversation.", approval: { status: "draft" } },
];

const stockProvenance = {
  platform: "Pexels", sourcePageUrl: "https://www.pexels.com/photo/tangalle-beach-sri-lanka-drone-view-16508234/",
  creator: "Malinda Bandara", licenseUrl: "https://www.pexels.com/license/", downloadDate: "2026-12-23",
  originalFilename: "pexels-malindabandaralk-16508234.jpg",
  usageRestrictions: "Illustrative coastal stock image; not Tango Divers premises or the business location. Person, property and trademark rights require publication review.",
  attributionRequired: false, temporary: true,
} as const;

export const contactMediaRecords: readonly GalleryMedia[] = [
  { id: "contact-hero-desktop", slug: "contact-hero-desktop", title: "Illustrative Tangalle coastline", kind: "photo", alt: "Aerial view of a rocky Tangalle coastline with buildings, trees and ocean waves.", source: contactMedia.heroDesktop,
    dimensions: { width: 1920, height: 1080 }, demonstration: true, stockProvenance,
    rights: { status: "pending" }, mediaApproval: { status: "draft" }, approval: { status: "draft" } },
  { id: "contact-hero-mobile", slug: "contact-hero-mobile", title: "Illustrative Tangalle coastline, mobile crop", kind: "photo", alt: "Aerial view of a rocky Tangalle coastline with buildings, trees and ocean waves.", source: contactMedia.heroMobile,
    dimensions: { width: 1080, height: 1440 }, demonstration: true, stockProvenance,
    rights: { status: "pending" }, mediaApproval: { status: "draft" }, approval: { status: "draft" } },
];
