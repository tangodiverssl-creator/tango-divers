import type { ContentApproval } from "../types/content.ts";

export interface LocalMediaReference {
  readonly source: `/brand/${string}` | `/media/${string}`;
  readonly approval: ContentApproval;
}

// File presence is separate from permission to publish. Approval is never
// inferred from a user copying an asset into public/.
export const siteMedia = {
  logo: { source: "/brand/logo.webp", approval: { status: "draft" } },
  hero: {
    desktopVideo: { source: "/media/hero/background-desktop.mp4", approval: { status: "draft" } },
    mobileVideo: { source: "/media/hero/background-mobile.mp4", approval: { status: "draft" } },
    desktopPoster: { source: "/media/hero/background-poster.webp", approval: { status: "draft" } },
    mobilePoster: { source: "/media/hero/background-poster-mobile.webp", approval: { status: "draft" } },
  } satisfies Record<string, LocalMediaReference>,
} as const satisfies { logo: LocalMediaReference; hero: Record<string, LocalMediaReference> };

export const heroMediaStrategy = {
  mobileQuery: "(max-width: 767px)",
  reducedMotionQuery: "(prefers-reduced-motion: reduce)",
  playback: { muted: true, playsInline: true, loop: true, preload: "none" },
} as const;

// Reserved replacement paths, not permission to publish. Register actual
// photographs in galleryMedia with alt text and byte-bound approval first.
export const homepageMedia = {
  "home-introduction": "/media/home/intro-underwater.webp",
  "introductory-diving": "/media/packages/introductory-diving.webp",
  "guided-diving": "/media/packages/guided-diving.webp",
  "explorer-preview": "/media/dive-sites/explorer-preview.webp",
  "gallery-01": "/media/gallery/photos/gallery-01.webp",
  "gallery-02": "/media/gallery/photos/gallery-02.webp",
  "gallery-03": "/media/gallery/photos/gallery-03.webp",
  "gallery-04": "/media/gallery/photos/gallery-04.webp",
  "gallery-05": "/media/gallery/photos/gallery-05.webp",
  "home-enquiry": "/media/home/enquiry-background.webp",
} as const;

export const packageMedia = {
  "hero-desktop": "/media/packages/hero/packages-hero.webp",
  "hero-mobile": "/media/packages/hero/packages-hero-mobile.webp",
  "discover-scuba-cover": "/media/packages/discover-scuba/cover.webp",
  "discover-scuba-dive-01": "/media/packages/discover-scuba/dive-01.webp",
  "discover-scuba-dive-02": "/media/packages/discover-scuba/dive-02.webp",
  "reef-explorer-cover": "/media/packages/reef-explorer/cover.webp",
  "reef-explorer-dive-01": "/media/packages/reef-explorer/dive-01.webp",
  "reef-explorer-dive-02": "/media/packages/reef-explorer/dive-02.webp",
  "ultimate-ocean-cover": "/media/packages/ultimate-ocean/cover.webp",
  "ultimate-ocean-dive-01": "/media/packages/ultimate-ocean/dive-01.webp",
  "ultimate-ocean-dive-02": "/media/packages/ultimate-ocean/dive-02.webp",
} as const satisfies Record<string, `/media/${string}`>;

export const diveSiteSlugs = ["shallow-coral-reef", "rocky-reef", "deep-ocean-site", "turtle-reef", "coral-garden", "ocean-pinnacle"] as const;
export type DiveSiteSlug = (typeof diveSiteSlugs)[number];
export const diveSiteMedia = {
  hero: "/media/dive-sites/hero/dive-sites-hero.webp" as const,
  locations: Object.fromEntries(diveSiteSlugs.map((slug) => [slug, {
    cover: `/media/dive-sites/${slug}/cover.webp`,
    photos: [1, 2, 3].map((number) => `/media/dive-sites/${slug}/photo-0${number}.webp`),
    video: `/media/dive-sites/${slug}/dive-video.mp4`,
    poster: `/media/dive-sites/${slug}/video-poster.webp`,
    captions: `/media/dive-sites/${slug}/captions.vtt`,
  }])) as Record<string, { cover: `/media/${string}`; photos: `/media/${string}`[]; video: `/media/${string}`; poster: `/media/${string}`; captions: `/media/${string}` }>,
} as const;
