import { diveSiteMedia, diveSiteSlugs } from "../config/media.mts";
import type { DiveSite } from "../types/content.ts";

export const diveSitesPageContent = {
  heroHeading: "Discover Tangalle Beneath the Waves.",
  heroDescription: "Explore dive sites, discover underwater landscapes and find your next ocean adventure with Tango Divers.",
  heroAction: "Explore the map",
  explorerHeading: "Explore the coast.",
  explorerDescription: "These six locations are illustrative interface examples. Names, depths, difficulty and positions are unverified and do not identify real dive sites.",
  schematicNotice: "Schematic coastal concept · not a navigational map or verified dive-site locations.",
  providerNotice: "Local schematic shown. Live map provider and geographical coordinates are pending review.",
  geographicalNotice: "Geographical coastline for context. All six dive-site markers are illustrative, unverified and not navigational guidance.",
  localMapNotice: "Locally served OpenStreetMap data. Client-confirmed dive-site coordinates remain pending.",
  closingHeading: "Plan your dive with Tango Divers.",
  closingDescription: "Ask the team about verified diving experiences, suitable options and current reservation arrangements.",
  closingAction: "Enquire on WhatsApp",
} as const;

const examples = [
  { name: "Shallow Coral Reef", depthMetres: { min: 5, max: 10 }, difficulty: "Beginner", x: 29, y: 56 },
  { name: "Rocky Reef", depthMetres: { min: 10, max: 18 }, difficulty: "Intermediate", x: 43, y: 43 },
  { name: "Deep Ocean Site", depthMetres: { min: 18, max: 25 }, difficulty: "Advanced", x: 67, y: 67 },
  { name: "Turtle Reef", depthMetres: { min: 6, max: 12 }, difficulty: "Beginner", x: 19, y: 69 },
  { name: "Coral Garden", depthMetres: { min: 8, max: 15 }, difficulty: "Intermediate", x: 60, y: 40 },
  { name: "Ocean Pinnacle", depthMetres: { min: 15, max: 25 }, difficulty: "Advanced", x: 77, y: 53 },
] as const;

// Percent positions belong only to the schematic and are not lat/long.
export const demonstrationDiveSites: readonly DiveSite[] = diveSiteSlugs.map((slug, index) => ({
  id: `site-0${index + 1}`,
  slug,
  name: examples[index].name,
  description: "Illustrative dive-site profile for development review. Ask Tango Divers about verified locations and available experiences.",
  fullDescription: "This sample location demonstrates how verified site details, photography and enquiries will appear. Its name, depth, difficulty and map position are not confirmed diving information.",
  coordinateStatus: "unverified",
  schematicPosition: { x: examples[index].x, y: examples[index].y },
  depthMetres: examples[index].depthMetres,
  difficulty: examples[index].difficulty,
  mediaSlugs: [`${slug}-cover`, ...[1, 2, 3].map((number) => `${slug}-photo-0${number}`)],
  videoMediaSlug: `${slug}-video`,
  relatedPackageSlugs: [],
  demonstration: true,
  approval: { status: "draft" },
}));

export const diveSiteGalleryRecords = [
  { slug: "dive-sites-hero", kind: "photo" as const, source: diveSiteMedia.hero, title: "Dive-site page hero pending", alt: "Dive-site hero photograph pending verified description", demonstration: true, approval: { status: "draft" as const } },
  ...diveSiteSlugs.flatMap((slug) => {
    const paths = diveSiteMedia.locations[slug];
    return [
      { slug: `${slug}-cover`, kind: "photo" as const, source: paths.cover, title: `${slug} cover pending`, alt: "Dive-site photograph pending verified description", demonstration: true, approval: { status: "draft" as const } },
      ...paths.photos.map((source, index) => ({ slug: `${slug}-photo-0${index + 1}`, kind: "photo" as const, source, title: `${slug} photograph pending`, alt: "Dive-site photograph pending verified description", demonstration: true, approval: { status: "draft" as const } })),
      { slug: `${slug}-video`, kind: "video" as const, source: paths.video, poster: paths.poster, captions: paths.captions, title: `${slug} video pending`, demonstration: true, approval: { status: "draft" as const } },
    ];
  }),
];
