"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { moveGalleryIndex } from "@/lib/gallery-collection.mts";

export interface ViewerMedia {
  readonly id: string;
  readonly kind: "photo" | "video";
  readonly title: string;
  readonly description?: string;
  readonly src: string | null;
  readonly alt?: string;
  readonly poster?: string | null;
  readonly captions?: string | null;
  readonly width?: number;
  readonly height?: number;
  readonly pendingLabel?: string;
}

export function FullscreenMediaViewer({ items, selectedIndex, onSelect, open, onClose, openerRef, dialogLabel, captionTitle, renderMedia }: {
  items: readonly ViewerMedia[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  open: boolean;
  onClose: () => void;
  openerRef: RefObject<HTMLButtonElement | null>;
  dialogLabel: string;
  captionTitle?: string;
  renderMedia?: (item: ViewerMedia) => ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef("");
  const previousScrollY = useRef(0);
  const onCloseRef = useRef(onClose);
  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      previousOverflow.current = document.body.style.overflow;
      previousScrollY.current = window.scrollY;
      dialog.showModal();
      document.body.style.overflow = "hidden";
    } else if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => () => {
    if (dialogRef.current?.open) document.body.style.overflow = previousOverflow.current;
  }, []);

  function handleClose() {
    document.body.style.overflow = previousOverflow.current;
    openerRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: previousScrollY.current, behavior: "instant" });
    onCloseRef.current();
  }

  function navigate(direction: number) {
    if (items.length > 1) onSelect(moveGalleryIndex(selectedIndex, direction, items.length));
  }

  const selectedMedia = items[selectedIndex];
  if (!selectedMedia) return null;
  const mediaTitle = captionTitle ?? selectedMedia.title;

  return <dialog ref={dialogRef} className={`site-gallery-dialog gallery-viewer ${items.length === 1 ? "gallery-viewer-single" : ""}`} aria-label={dialogLabel} onClose={handleClose} onKeyDown={(event) => {
    // Native video controls use arrow keys for seeking and volume; let them handle focused video input.
    if ((event.target as HTMLElement).closest("video")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); navigate(event.key === "ArrowLeft" ? -1 : 1); }
  }}>
    <button type="button" className="site-gallery-icon-button site-gallery-close" onClick={() => dialogRef.current?.close()} aria-label="Close gallery"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg></button>
    <figure className="site-gallery-figure">
      <div className="site-gallery-stage">
        {items.length > 1 && <button type="button" className="site-gallery-icon-button site-gallery-previous" onClick={() => navigate(-1)} aria-label="Previous gallery photograph"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>}
        <div className="site-gallery-image" key={selectedMedia.id}>
          {open && (renderMedia ? renderMedia(selectedMedia) : selectedMedia.kind === "photo" && selectedMedia.src
            ? <div className="gallery-viewer-media" style={{ aspectRatio: `${selectedMedia.width ?? 4} / ${selectedMedia.height ?? 3}` }}><Image src={selectedMedia.src} alt={selectedMedia.alt ?? selectedMedia.title} fill sizes="(max-width: 767px) 100vw, 85vw" /></div>
            : selectedMedia.kind === "video" && selectedMedia.src && selectedMedia.poster
              ? <video key={selectedMedia.id} controls preload="none" poster={selectedMedia.poster} aria-label={selectedMedia.description ?? selectedMedia.title} className="gallery-viewer-video"><source src={selectedMedia.src} type="video/mp4" />{selectedMedia.captions && <track kind="captions" src={selectedMedia.captions} srcLang="en" label="English" />}</video>
              : <div className="site-photo gallery-viewer-placeholder"><span className="site-photo-pending">{selectedMedia.pendingLabel ?? "Media pending review"}</span></div>)}
        </div>
        {items.length > 1 && <button type="button" className="site-gallery-icon-button site-gallery-next" onClick={() => navigate(1)} aria-label="Next gallery photograph"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>}
      </div>
      <figcaption className="site-gallery-caption" aria-live="polite" aria-atomic="true">{mediaTitle} · {selectedIndex + 1} / {items.length}</figcaption>
    </figure>
  </dialog>;
}
