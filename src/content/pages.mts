import { businessConfig } from "../config/business.mts";
import type { ContentApproval } from "../types/content.ts";
import { homepageContent, type HomepageContent } from "./homepage.mts";
import { packagesPageContent } from "./packages.mts";
import { diveSitesPageContent } from "./dive-sites.mts";
import { galleryPageContent } from "./gallery.mts";
import { aboutSafetyPageContent, type AboutSafetyPageContent } from "./about-safety.mts";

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
    title: "Contact",
    description: `Contact ${businessConfig.name} in ${businessConfig.location} by WhatsApp, telephone or email.`,
    paragraphs: ["Use the links below to enquire about diving."],
    approval: { status: "draft" },
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description: `The privacy policy page for ${businessConfig.name}.`,
    paragraphs: ["The privacy policy is pending business review and approval."],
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
    paragraphs: ["The cookie policy is pending business review and approval."],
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
