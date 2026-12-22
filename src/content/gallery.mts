import { galleryPageMedia } from "../config/media.mts";
import type { GalleryCategory, GalleryMedia, LocalMediaPath } from "../types/content.ts";

export const galleryCategories = [
  { id: "all", label: "All media" },
  { id: "underwater", label: "Underwater" },
  { id: "marine-life", label: "Marine life" },
  { id: "diving-experiences", label: "Diving experiences" },
  { id: "dive-sites", label: "Dive sites" },
  { id: "behind-the-scenes", label: "Behind the scenes" },
  { id: "videos", label: "Videos" },
] as const;
export type GalleryFilter = (typeof galleryCategories)[number]["id"];

const photoGroups: readonly {
  category: GalleryCategory;
  title: string;
  paths: readonly string[];
}[] = [
  { category: "underwater", title: "Underwater study", paths: galleryPageMedia.photos.underwater },
  { category: "marine-life", title: "Marine life study", paths: galleryPageMedia.photos.marineLife },
  { category: "diving-experiences", title: "Diving experience study", paths: galleryPageMedia.photos.divingExperiences },
  { category: "dive-sites", title: "Dive-site study", paths: galleryPageMedia.photos.diveSites },
  { category: "behind-the-scenes", title: "Behind-the-scenes study", paths: galleryPageMedia.photos.behindTheScenes },
];

const draft = { status: "draft" } as const;
const pendingRights = { status: "pending" } as const;
const photoLayouts = ["featured", "standard", "portrait", "standard", "wide", "standard", "portrait", "standard", "featured", "standard", "portrait", "standard", "wide", "standard", "portrait"] as const;
const stockLicenseUrl = "https://unsplash.com/license";
const stockRestrictions = "No standalone resale or competing stock service; review depicted people, brands and property separately.";
const pexelsLicenseUrl = "https://www.pexels.com/license/";
const stockVideoDetails = [
  { title: "Sunlight over seagrass", description: "Sunlight moving across shallow blue water and a seagrass bed.", page: "a-coral-reef-with-algae-growing-on-it-19389720", creator: "Kmeel.com Videos", originalFilename: "19389720-uhd_3840_2160_25fps.mp4", durationSeconds: 13.48, width: 1280, height: 720 },
  { title: "Sea turtle over the reef", description: "A sea turtle swimming above a coral-covered seabed.", page: "a-sea-turtle-swimming-over-a-coral-reef-12313511", creator: "Rose Santana", originalFilename: "12313511-hd_1906_1080_30fps.mp4", durationSeconds: 8.008, width: 1272, height: 720 },
  { title: "Diver above the reef", description: "A scuba diver swimming above a coral reef with fish nearby.", page: "beauty-under-the-sea-1457024", creator: "Tom Fisk", originalFilename: "1457024-hd_1920_1080_30fps.mp4", durationSeconds: 18.018, width: 1280, height: 720 },
] as const;

const stockPhotoDetails: Record<string, { title: string; alt: string; page: string; creator: string; imageId: string; width: number; height: number }> = {
  "gallery-underwater-01": { title: "Divers among the reef", alt: "Two scuba divers swimming beside a reef with a school of yellow fish.", page: "two-people-scuba-diving-underwater-7i5HMCGupVw", creator: "Sebastian Pena Lambarri", imageId: "photo-1544551763-46a013bb70d5", width: 1600, height: 1066 },
  "gallery-underwater-02": { title: "Into the blue", alt: "A diver ascending through deep blue water toward the surface.", page: "a-scuba-diver-explores-the-underwater-world-6ZbcGIaaJXg", creator: "Ibrahim Shabil", imageId: "photo-1743656619909-cf3584e22367", width: 1500, height: 2000 },
  "gallery-underwater-03": { title: "Above the reef", alt: "A scuba diver swimming over a reef in clear blue water.", page: "scuba-diver-swimming-underwater-CliuXLGbKV4", creator: "Kris-Mikael Krister", imageId: "photo-1519676241691-fe10cb097ae5", width: 1600, height: 900 },
  "gallery-underwater-04": { title: "Open water", alt: "Scuba diver with pink fins swimming through open blue water.", page: "a-diver-explores-the-deep-blue-ocean-8dbjMGFid84", creator: "Karthik B K", imageId: "photo-1751618038233-5172d0d778b1", width: 1600, height: 1200 },
  "gallery-marine-life-01": { title: "Sea turtle in clear water", alt: "Close view of a sea turtle swimming in clear water.", page: "a-close-up-of-a-sea-turtle-swimming-in-clear-water-MFxtBDEJiyQ", creator: "Marina Zvada", imageId: "photo-1767811092391-5fe8e9be60ac", width: 1500, height: 2000 },
  "gallery-marine-life-02": { title: "Beneath the surface", alt: "Sea turtle swimming below a sunlit ocean surface.", page: "sea-turtle-swimming-in-blue-water-Uu1CtKngEXY", creator: "Naja Bertolt Jensen", imageId: "photo-1589634749362-a8ef3056cbe9", width: 1500, height: 2000 },
  "gallery-marine-life-03": { title: "Reef life", alt: "Small orange fish swimming around a coral-covered reef.", page: "coral-reef-teeming-with-small-orange-fish-underwater-57CjMoK0crY", creator: "Ekaterina Zlotnikova", imageId: "photo-1759414386298-e62b69085e50", width: 1600, height: 1068 },
  "gallery-marine-life-04": { title: "Coral and fish", alt: "Pink coral formation with small fish swimming nearby.", page: "school-of-fish-swimming-around-colorful-coral-reef-xnhRhKsfJxo", creator: "Andrea Roselli", imageId: "photo-1771521364782-b88e79c6a998", width: 1600, height: 1068 },
  "gallery-diving-experiences-01": { title: "Along the reef", alt: "Scuba diver seen from behind above a coral reef.", page: "scuba-diver-exploring-coral-reef-and-deep-blue-ocean-7dtqHbPtwZs", creator: "NIR HIMI", imageId: "photo-1758968563782-186a64de4afc", width: 1600, height: 2000 },
  "gallery-diving-experiences-02": { title: "Across the reef", alt: "Scuba diver swimming near a sea turtle over an underwater reef.", page: "a-scuba-diver-and-a-turtle-on-a-coral-reef-M7jr_1lBoKk", creator: "Jessie Marie Sorenson", imageId: "photo-1637804438194-a638908197b2", width: 1600, height: 900 },
  "gallery-diving-experiences-03": { title: "A deeper view", alt: "Scuba diver seen from behind above a rocky underwater reef.", page: "scuba-diver-ascending-from-the-ocean-floor-iBp-lc8NzIQ", creator: "NIR HIMI", imageId: "photo-1758968571011-af0157c61d7b", width: 1600, height: 2000 },
  "gallery-dive-sites-01": { title: "Rock and coral", alt: "Coral and sponges growing across an underwater rocky outcrop.", page: "a-coral-reef-with-fish-d66h6nyakvc", creator: "Karl Callwood", imageId: "photo-1657952097610-c684335e9957", width: 1600, height: 1200 },
  "gallery-dive-sites-02": { title: "Reef in blue water", alt: "Coral formation and small fish in clear blue water.", page: "school-of-fish-swims-above-colorful-coral-reef-iiYDgodFDP0", creator: "Ken Suarez", imageId: "photo-1771905289172-5078b6ede205", width: 1600, height: 1066 },
  "gallery-behind-the-scenes-01": { title: "Dive equipment", alt: "Two silver scuba tanks with regulators against a wall.", page: "two-metal-scuba-tanks-with-regulators-w4CAFWU4rLk", creator: "iridial", imageId: "photo-1786690511605-28e5120c0062", width: 1466, height: 2000 },
  "gallery-behind-the-scenes-02": { title: "Dive boat at sea", alt: "Small dive boat floating on blue water under a clear sky.", page: "a-dive-boat-floats-in-beautiful-blue-waters-TsORFOAwm_E", creator: "Michael McKay", imageId: "photo-1752044809791-ce0dbefa2cb6", width: 1600, height: 1067 },
};

function stockProvenance(page: string, creator: string, imageId: string) {
  return { platform: "Unsplash", sourcePageUrl: `https://unsplash.com/photos/${page}`, creator,
    licenseUrl: stockLicenseUrl, downloadDate: "2026-12-16", originalFilename: `${imageId}.jpg`,
    usageRestrictions: stockRestrictions, attributionRequired: false, temporary: true } as const;
}

const unorderedSampleMedia: readonly GalleryMedia[] = [
  ...photoGroups.flatMap((group) => group.paths.map((source, index) => {
    const number = String(index + 1).padStart(2, "0");
    const slug = `gallery-${group.category}-${number}`;
    const detail = stockPhotoDetails[slug];
    if (!detail) throw new Error(`Missing stock provenance for ${slug}`);
    const displayOrder = photoGroups.slice(0, photoGroups.indexOf(group)).reduce((count, preceding) => count + preceding.paths.length, 0) + index + 1;
    return {
      id: `photo-${group.category}-${number}`, slug, kind: "photo" as const,
      title: detail.title, alt: detail.alt,
      source: source as LocalMediaPath, categories: group.category === "marine-life" && index === 3 ? [group.category, "underwater" as const] : [group.category],
      displayOrder, layout: photoLayouts[displayOrder - 1],
      dimensions: { width: detail.width, height: detail.height },
      featured: photoLayouts[displayOrder - 1] === "featured",
      stockProvenance: stockProvenance(detail.page, detail.creator, detail.imageId),
      rights: pendingRights, mediaApproval: draft, demonstration: true, approval: draft,
    };
  })),
  ...galleryPageMedia.videos.map((paths, index) => {
    const category = (["underwater", "marine-life", "diving-experiences"] as const)[index];
    const footage = stockVideoDetails[index];
    if (!footage) throw new Error(`Missing stock footage details for ${category}`);
    return {
      id: `video-${category}-01`, slug: `gallery-video-${category}-01`, kind: "video" as const,
      title: footage.title, description: footage.description, durationSeconds: footage.durationSeconds,
      source: paths.source as LocalMediaPath, poster: paths.poster as LocalMediaPath,
      audioStatus: "silent" as const,
      categories: [category], displayOrder: 16 + index, layout: "wide" as const,
      dimensions: { width: footage.width, height: footage.height }, featured: false,
      stockProvenance: { platform: "Pexels", sourcePageUrl: `https://www.pexels.com/video/${footage.page}/`, creator: footage.creator,
        licenseUrl: pexelsLicenseUrl, downloadDate: "2026-12-22", originalFilename: footage.originalFilename,
        usageRestrictions: "No standalone resale or implied endorsement; review depicted people, brands and property separately.", attributionRequired: false, temporary: true } as const,
      rights: pendingRights, mediaApproval: draft, demonstration: true, approval: draft,
    };
  }),
];

const editorialOrder = [
  "gallery-underwater-01", "gallery-marine-life-01", "gallery-video-underwater-01",
  "gallery-diving-experiences-01", "gallery-underwater-02", "gallery-dive-sites-01",
  "gallery-marine-life-02", "gallery-behind-the-scenes-01", "gallery-video-marine-life-01",
  "gallery-underwater-03", "gallery-diving-experiences-02", "gallery-marine-life-03",
  "gallery-dive-sites-02", "gallery-video-diving-experiences-01", "gallery-underwater-04",
  "gallery-behind-the-scenes-02", "gallery-diving-experiences-03", "gallery-marine-life-04",
] as const;

export const sampleGalleryMedia: readonly GalleryMedia[] = editorialOrder.map((slug, index) => {
  const record = unorderedSampleMedia.find((candidate) => candidate.slug === slug);
  if (!record) throw new Error(`Missing gallery media record: ${slug}`);
  return { ...record, displayOrder: index + 1, layout: record.kind === "video" ? "wide" : photoLayouts[index], featured: record.kind === "photo" && photoLayouts[index] === "featured" };
});

export const galleryHeroMedia: readonly GalleryMedia[] = [
  { id: "gallery-hero-desktop", slug: "gallery-hero-desktop", kind: "photo", title: "Underwater light", alt: "Sunbeams and bubbles in deep blue underwater scenery.", source: galleryPageMedia.heroDesktop, dimensions: { width: 1920, height: 1080 }, stockProvenance: stockProvenance("photography-of-blue-water-QURU8IY-RaI", "Sarah Lee", "photo-1549074862-6173e20d02a8"), rights: pendingRights, mediaApproval: draft, demonstration: true, approval: draft },
  { id: "gallery-hero-mobile", slug: "gallery-hero-mobile", kind: "photo", title: "Underwater light mobile crop", alt: "Sunbeams and bubbles in deep blue underwater scenery.", source: galleryPageMedia.heroMobile, dimensions: { width: 1080, height: 1440 }, stockProvenance: stockProvenance("photography-of-blue-water-QURU8IY-RaI", "Sarah Lee", "photo-1549074862-6173e20d02a8"), rights: pendingRights, mediaApproval: draft, demonstration: true, approval: draft },
];

export const galleryPageContent = {
  heroHeading: "A World Beneath the Surface.",
  heroDescription: "Explore the ocean through underwater moments, marine life and diving experiences.",
  heroAction: "Explore the gallery",
  introductionHeading: "Moments beneath the waves.",
  introductionDescription: "Explore a selection of underwater life, diving moments and ocean landscapes.",
  stockDisclosure: "Illustrative underwater photography and footage.",
  finalHeading: "Experience it for yourself.",
  finalDescription: "Discover suitable diving experiences and plan your next ocean adventure with Tango Divers.",
  heroDesktopSlug: galleryHeroMedia[0].slug,
  heroMobileSlug: galleryHeroMedia[1].slug,
  mediaSlugs: editorialOrder,
} as const;
