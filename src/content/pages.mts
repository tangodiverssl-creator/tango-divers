import { businessConfig } from "../config/business.mts";
import type { ContentApproval } from "../types/content.ts";
import { homepageContent, type HomepageContent } from "./homepage.mts";
import { packagesPageContent } from "./packages.mts";
import { diveSitesPageContent } from "./dive-sites.mts";
import { galleryPageContent } from "./gallery.mts";
import { aboutSafetyPageContent, type AboutSafetyPageContent } from "./about-safety.mts";
import { contactPageContent, type ContactPageContent } from "./contact.mts";

export interface SitePage {
  readonly title: string;
  readonly description: string;
  readonly paragraphs: readonly string[];
  readonly approval: ContentApproval;
  readonly homepage?: HomepageContent;
  readonly packagesPage?: {
    readonly heroHeading: string;
    readonly heroDescription: string;
    readonly introductionHeading: string;
    readonly introductionDescription: string;
    readonly finalHeading: string;
    readonly finalDescription: string;
    readonly labels: Readonly<Record<string, string>>;
  };
  readonly diveSitesPage?: Readonly<Record<string, string>>;
  readonly galleryPage?: {
    readonly heroHeading: string; readonly heroDescription: string; readonly heroAction: string;
    readonly introductionHeading: string; readonly introductionDescription: string; readonly stockDisclosure: string;
    readonly finalHeading: string; readonly finalDescription: string;
    readonly heroDesktopSlug: string; readonly heroMobileSlug: string; readonly mediaSlugs: readonly string[];
  };
  readonly aboutSafetyPage?: AboutSafetyPageContent;
  readonly contactPage?: ContactPageContent;
}

export const requiredSitePaths = [
  "/", "/dive-packages", "/explore-dive-sites", "/gallery", "/about-safety", "/contact",
  "/privacy-policy", "/terms-and-conditions", "/cookie-policy", "/refund-policy",
] as const;

export const sitePages = {
  "/": {
    title: "Scuba Diving in Tangalle, Sri Lanka | Tango Divers",
    description: "Discover the underwater side of Tangalle with Tango Divers. Explore diving experiences, dive sites and underwater photography, and plan your dive through WhatsApp.",
    paragraphs: [homepageContent.hero.description],
    homepage: homepageContent,
    approval: { status: "draft" },
  },
  "/dive-packages": {
    title: "Dive Packages in Tangalle, Sri Lanka",
    description: "Explore sample diving experiences near Tangalle and enquire with Tango Divers for current details and pricing.",
    paragraphs: [packagesPageContent.heroDescription],
    packagesPage: packagesPageContent,
    approval: { status: "draft" },
  },
  "/explore-dive-sites": {
    title: "Explore Dive Sites in Tangalle | Tango Divers",
    description: "Preview an interactive dive-site explorer for Tangalle. Illustrated locations and details await business verification and approval.",
    paragraphs: [diveSitesPageContent.heroDescription],
    diveSitesPage: diveSitesPageContent,
    approval: { status: "draft" },
  },
  "/gallery": {
    title: "Underwater Photo & Video Gallery | Tango Divers",
    description: `Explore illustrative underwater photography, marine life and diving moments with ${businessConfig.name} in Tangalle.`,
    paragraphs: [galleryPageContent.heroDescription],
    galleryPage: galleryPageContent,
    approval: { status: "draft" },
  },
  "/about-safety": {
    title: "About & Safety in Tangalle | Tango Divers",
    description: `Meet the instructor and explore draft diving preparation information for ${businessConfig.name} in Tangalle.`,
    paragraphs: [aboutSafetyPageContent.heroDescription],
    aboutSafetyPage: aboutSafetyPageContent,
    approval: { status: "draft" },
  },
  "/contact": {
    title: "Contact Tango Divers in Tangalle | WhatsApp, Phone & Directions",
    description: `Contact ${businessConfig.name} in ${businessConfig.location} by WhatsApp, telephone or email. Optionally load Google Maps or open directions.`,
    paragraphs: [contactPageContent.heroDescription],
    contactPage: contactPageContent,
    approval: { status: "draft" },
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description: `The privacy policy page for ${businessConfig.name}.`,
    paragraphs: ["Draft for review: The Contact page includes a Google Maps Satellite embed that may load automatically as you reach the map section. Your browser can connect to Google without a separate activation click. Google may receive your IP address, browser information and other request data, and may use cookies or other storage. Get directions opens Google Maps in a separate tab when you choose it. Google's Privacy Policy describes its practices. Final policy wording and any applicable consent requirements need business and legal review before publication."],
    approval: { status: "draft" },
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions",
    description: `The customer terms and conditions page for ${businessConfig.name}.`,
    paragraphs: ["Customer terms and conditions are pending business review and approval."],
    approval: { status: "draft" },
  },
  "/cookie-policy": {
    title: "Cookie Policy",
    description: `The cookie policy page for ${businessConfig.name}.`,
    paragraphs: ["Draft for review: This website does not set a Contact map preference cookie. The Google Maps iframe may load automatically when you reach the Contact map section, and Google may use third-party cookies or other browser storage. A separate Get directions link opens Google Maps only when you choose it. The final cookie policy and any applicable consent requirements need business and legal review before publication."],
    approval: { status: "draft" },
  },
  "/refund-policy": {
    title: "Refund and Cancellation Policy",
    description: `The refund and cancellation policy page for ${businessConfig.name}.`,
    paragraphs: ["The refund and cancellation policy is pending business review and approval."],
    approval: { status: "draft" },
  },
} satisfies Record<(typeof requiredSitePaths)[number], SitePage>;

export type SitePath = keyof typeof sitePages;
