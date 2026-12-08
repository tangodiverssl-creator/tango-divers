import type { DivePackage } from "../types/content.ts";

// Structural examples are never part of the publication catalog.
export const illustrativeDiveExperiences: readonly DivePackage[] = [
  { slug: "introductory-diving", name: "Introductory diving", description: "Curious about a first dive? Ask the team about introductory options and what may suit your experience level.", mediaSlugs: ["introductory-diving"] },
  { slug: "guided-diving", name: "Guided diving", description: "Planning time beneath the surface? Discuss your diving experience and the options available with Tango Divers.", mediaSlugs: ["guided-diving"] },
].map((experience) => ({ ...experience, inclusions: [], demonstration: true, approval: { status: "draft" } }));
