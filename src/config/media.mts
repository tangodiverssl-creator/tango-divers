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
