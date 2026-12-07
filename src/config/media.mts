interface LocalMediaReference {
  readonly source: `/brand/${string}` | `/media/${string}`;
  readonly status: "draft" | "verified";
}

// File presence is separate from permission to publish. Approval is never
// inferred from a user copying an asset into public/.
export const siteMedia = {
  logo: { source: "/brand/logo.png", status: "draft" },
  hero: {
    desktopVideo: { source: "/media/hero/background-desktop.mp4", status: "draft" },
    mobileVideo: { source: "/media/hero/background-mobile.mp4", status: "draft" },
    desktopPoster: { source: "/media/hero/background-poster.webp", status: "draft" },
    mobilePoster: { source: "/media/hero/background-poster-mobile.webp", status: "draft" },
  } satisfies Record<string, LocalMediaReference>,
} as const satisfies { logo: LocalMediaReference; hero: Record<string, LocalMediaReference> };

export const heroMediaStrategy = {
  mobileQuery: "(max-width: 767px)",
  reducedMotionQuery: "(prefers-reduced-motion: reduce)",
  playback: { muted: true, playsInline: true, loop: true, preload: "none" },
} as const;
