import type { DivePackage } from "../types/content.ts";

export const packagesPageContent = {
  heroHeading: "Your next adventure lies beneath.",
  heroDescription: "Discover diving experiences along the southern coast of Sri Lanka.",
  introductionHeading: "Find your perfect dive.",
  introductionDescription: "Explore the example experiences below, then ask Tango Divers to confirm what is currently available and suitable for you.",
  finalHeading: "Ready to talk about diving?",
  finalDescription: "Contact Tango Divers for current experiences, prices and arrangements.",
  labels: {
    draftNotice: "Draft page Â· sample experiences and prices pending business confirmation.",
    illustrativePackage: "Illustrative package Â· not a confirmed Tango Divers offering",
    duration: "Total experience duration",
    locationCount: "Illustrative location count",
    verifiedLocationCount: "Dive locations",
    durationNote: "Experience duration is not continuous underwater time. Ask Tango Divers to confirm actual dive time and eligibility.",
    illustrativePrice: "Illustrative prices Â· confirm current pricing and eligibility.",
    localPrice: "Sri Lankan local price",
    details: "View package details",
    hideDetails: "Hide package details",
    specialLocations: "Special locations",
    illustrativeLocation: "illustrative, not a verified dive site",
    inclusions: "Inclusions",
    exclusions: "Exclusions",
    pendingInclusions: "Inclusions: pending confirmation.",
    pendingExclusions: "Exclusions: pending confirmation.",
    pendingEligibility: "Eligibility and certification requirements: pending confirmation.",
    finalCta: "Enquire on WhatsApp",
  },
} as const;

// User-provided examples. Demonstration status prevents release even if an
// approval object is accidentally added later.
export const sampleDivePackages: readonly DivePackage[] = ([
  { slug: "discover-scuba", name: "Discover Scuba Diving", description: "Take your first breath beneath the ocean and discover a whole new world under the waves.", experienceCategory: "Beginner experience", experienceDurationMinutes: 120, locationCount: 1, specialLocations: [{ name: "Shallow Coral Reef", status: "illustrative", siteSlug: "shallow-coral-reef" }], internationalPrice: { kind: "fixed", amount: 65, currency: "USD" }, localPrice: { kind: "fixed", amount: 12000, currency: "LKR" }, mediaSlugs: ["discover-scuba-cover", "discover-scuba-dive-01", "discover-scuba-dive-02"], displayOrder: 1, featuredOnHomepage: true },
  { slug: "reef-explorer", name: "Reef Explorer", description: "Venture further beneath the surface and explore vibrant underwater landscapes.", experienceCategory: "Intermediate experience", experienceDurationMinutes: 240, locationCount: 2, specialLocations: [{ name: "Coral Garden", status: "illustrative", siteSlug: "coral-garden" }, { name: "Rocky Reef", status: "illustrative", siteSlug: "rocky-reef" }], internationalPrice: { kind: "fixed", amount: 110, currency: "USD" }, localPrice: { kind: "fixed", amount: 22000, currency: "LKR" }, mediaSlugs: ["reef-explorer-cover", "reef-explorer-dive-01", "reef-explorer-dive-02"], displayOrder: 2, featuredOnHomepage: true },
  { slug: "ultimate-ocean", name: "Ultimate Ocean Adventure", description: "Spend more time exploring the ocean through multiple underwater environments.", experienceCategory: "Extended diving adventure", experienceDurationMinutes: 360, locationCount: 3, specialLocations: [{ name: "Coral Garden", status: "illustrative", siteSlug: "coral-garden" }, { name: "Rocky Reef", status: "illustrative", siteSlug: "rocky-reef" }, { name: "Underwater Rock Formations", status: "illustrative" }], internationalPrice: { kind: "fixed", amount: 165, currency: "USD" }, localPrice: { kind: "fixed", amount: 35000, currency: "LKR" }, mediaSlugs: ["ultimate-ocean-cover", "ultimate-ocean-dive-01", "ultimate-ocean-dive-02"], displayOrder: 3, featuredOnHomepage: false },
] as const).map((packageRecord): DivePackage => ({ ...packageRecord, pricingUnit: "person", inclusions: [], exclusions: [], demonstration: true, approval: { status: "draft" } }));
