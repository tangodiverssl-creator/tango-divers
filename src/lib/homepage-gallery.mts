import type { GalleryMedia } from "../types/content.ts";

export function hasIllustrativeHomepageGalleryPhotography(
  selectedSlugs: readonly string[],
  mediaRecords: readonly GalleryMedia[],
  isAvailable: (source: string) => boolean,
  publicBuild = false,
): boolean {
  const selected = new Set(selectedSlugs);
  return mediaRecords.some((record) => selected.has(record.slug) && record.kind === "photo" &&
    record.stockProvenance?.temporary === true && (!publicBuild || record.approval.status === "approved") &&
    isAvailable(record.source));
}
