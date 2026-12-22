import type { GalleryMedia } from "../types/content.ts";
import type { GalleryFilter } from "../content/gallery.mts";

export const initialGalleryCount = 12;
export const galleryPageIncrement = 6;

export function filterGalleryMedia(media: readonly GalleryMedia[], filter: GalleryFilter): GalleryMedia[] {
  return media.filter((record) => filter === "all" || (filter === "videos" ? record.kind === "video" : record.categories?.includes(filter)));
}

export function visibleGalleryMedia(media: readonly GalleryMedia[], filter: GalleryFilter, limit: number): GalleryMedia[] {
  return filterGalleryMedia(media, filter).slice(0, Math.max(0, limit));
}

export function nextGalleryLimit(currentLimit: number, matchingCount: number): number {
  return Math.min(matchingCount, currentLimit + galleryPageIncrement);
}

export function moveGalleryIndex(currentIndex: number, direction: number, itemCount: number): number {
  return itemCount > 0 ? (currentIndex + direction + itemCount) % itemCount : 0;
}
