"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { galleryCategories, type GalleryFilter } from "@/content/gallery.mts";
import { filterGalleryMedia, galleryPageIncrement, initialGalleryCount, nextGalleryLimit } from "@/lib/gallery-collection.mts";
import type { GalleryMedia } from "@/types/content";
import { FullscreenMediaViewer, type ViewerMedia } from "./fullscreen-media-viewer";

export interface ResolvedGalleryItem {
  readonly media: GalleryMedia;
  readonly sourceAvailable: boolean;
  readonly posterAvailable: boolean;
  readonly captionsAvailable: boolean;
}

function formatVideoDuration(seconds: number): string {
  const wholeSeconds = Math.floor(seconds);
  return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, "0")}`;
}

export function GalleryCollection({ items }: { items: readonly ResolvedGalleryItem[] }) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("all");
  const [visibleCount, setVisibleCount] = useState(initialGalleryCount);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const focusNewTileIndex = useRef<number | null>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const matching = useMemo(() => filterGalleryMedia(items.map((item) => item.media), activeFilter).map((media) => items.find((item) => item.media.slug === media.slug)!), [items, activeFilter]);
  const visible = matching.slice(0, visibleCount);
  const viewerItems: ViewerMedia[] = visible.map(({ media, sourceAvailable, posterAvailable, captionsAvailable }) => ({
    id: media.id ?? media.slug, kind: media.kind, title: media.title,
    description: media.kind === "video" ? media.description : undefined,
    src: sourceAvailable ? media.source : null,
    alt: media.kind === "photo" ? media.alt : undefined,
    poster: media.kind === "video" && posterAvailable ? media.poster : null,
    captions: media.kind === "video" && captionsAvailable ? media.captions : null,
    width: media.dimensions?.width, height: media.dimensions?.height,
    pendingLabel: media.kind === "video" ? "Video media pending · illustrative slot" : "Photograph pending · illustrative slot",
  }));

  useEffect(() => {
    if (focusNewTileIndex.current === null) return;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-gallery-index="${focusNewTileIndex.current}"]`)?.focus({ preventScroll: true });
    focusNewTileIndex.current = null;
  }, [visibleCount]);

  function selectFilter(filter: GalleryFilter) {
    setActiveFilter(filter);
    setVisibleCount(initialGalleryCount);
    setSelectedIndex(0);
  }

  function loadMore() {
    const next = nextGalleryLimit(visibleCount, matching.length);
    if (next === matching.length) focusNewTileIndex.current = visibleCount;
    setVisibleCount(next);
  }

  function openMedia(index: number, button: HTMLButtonElement) {
    openerRef.current = button;
    setSelectedIndex(index);
    setIsViewerOpen(true);
  }

  const availableCategories = galleryCategories.filter(({ id }) => id === "all" || filterGalleryMedia(items.map((item) => item.media), id).length > 0);

  return <div className="gallery-browser" id="gallery-media">
    <div className="container">
      <div className="gallery-filter-heading"><h2>Explore the collection.</h2><p aria-live="polite">Showing {visible.length} of {matching.length} moments</p></div>
      <div className="gallery-filters" role="group" aria-label="Filter gallery media">{availableCategories.map(({ id, label }) => <button type="button" key={id} aria-pressed={activeFilter === id} onClick={() => selectFilter(id)}>{label}</button>)}</div>
      {visible.length ? <div className="gallery-grid" ref={gridRef}>{visible.map(({ media, sourceAvailable, posterAvailable }, index) => {
        // A poster alone must not advertise a video that cannot play.
        const hasVisual = media.kind === "photo" ? sourceAvailable : sourceAvailable && posterAvailable;
        return <button type="button" key={media.slug} data-gallery-index={index} className={`gallery-tile gallery-tile--${media.layout ?? "standard"} ${media.kind === "video" ? "gallery-tile--video" : ""} ${hasVisual ? "gallery-tile--available" : "gallery-tile--pending"}`} onClick={(event) => openMedia(index, event.currentTarget)} aria-label={`${media.title}. ${hasVisual ? "Open fullscreen viewer" : "Preview illustrative media slot"}`}>
          {hasVisual ? <Image src={media.kind === "photo" ? media.source : media.poster!} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 1023px) 50vw, 33vw" loading="lazy" /> : <span className="gallery-tile-placeholder" aria-hidden="true" />}
          <span className="gallery-tile-overlay" aria-hidden="true" />
          <span className="gallery-tile-title">{media.title}</span>
          {hasVisual && <span className={`gallery-tile-expand ${media.kind === "video" ? "gallery-tile-play" : ""}`} aria-hidden="true">{media.kind === "video" ? "▶" : "↗"}</span>}
          {hasVisual && media.kind === "video" && media.durationSeconds && <span className="gallery-tile-duration" aria-hidden="true">{formatVideoDuration(media.durationSeconds)}</span>}
          {!hasVisual && <span className="gallery-tile-pending">{media.kind === "video" ? "Video pending" : "Photograph pending"} · illustrative</span>}
        </button>;
      })}</div> : <p className="gallery-empty" role="status">No media is available in this category yet.</p>}
      {visible.length < matching.length && <div className="gallery-load-wrap"><button type="button" className="gallery-load-more" onClick={loadMore}>Load more moments <span aria-hidden="true">+{Math.min(galleryPageIncrement, matching.length - visible.length)}</span></button></div>}
    </div>
    <FullscreenMediaViewer items={viewerItems} selectedIndex={selectedIndex} onSelect={setSelectedIndex} open={isViewerOpen} onClose={() => setIsViewerOpen(false)} openerRef={openerRef} dialogLabel="Gallery photo and video viewer" />
  </div>;
}
