"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { FullscreenMediaViewer, type ViewerMedia } from "@/components/gallery/fullscreen-media-viewer";

export interface InstructorPhotoSlot {
  readonly slug: string;
  readonly source: string | null;
  readonly alt: string;
  readonly label: string;
}

export function InstructorPhotography({ portrait, supporting }: { portrait: InstructorPhotoSlot; supporting: readonly InstructorPhotoSlot[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const openerRef = useRef<HTMLButtonElement>(null);
  const slots = [portrait, ...supporting];
  const available = slots.filter((photo) => photo.source);
  const viewerItems: ViewerMedia[] = available.map((photo) => ({ id: photo.slug, kind: "photo", title: photo.label, src: photo.source, alt: photo.alt }));

  function renderPhoto(photo: InstructorPhotoSlot, className: string) {
    const availableIndex = available.findIndex((entry) => entry.slug === photo.slug);
    if (!photo.source || availableIndex < 0) return <div className={`${className} instructor-photo-placeholder`} role="img" aria-label={`${photo.label} pending original photography`}><span>{className.includes("support") ? "Photo pending" : "Original instructor photograph pending"}</span></div>;
    return <button type="button" className={`${className} instructor-photo-button`} aria-label={`View ${photo.label} fullscreen`} onClick={(event) => {
      openerRef.current = event.currentTarget;
      setSelectedIndex(availableIndex);
      setIsOpen(true);
    }}><Image src={photo.source} alt={photo.alt} fill sizes={className.includes("portrait") ? "(max-width: 767px) 100vw, 42vw" : "(max-width: 767px) 33vw, 18vw"} /></button>;
  }

  return <>
    {renderPhoto(portrait, "instructor-portrait")}
    <div className="instructor-supporting" aria-label="Instructor photography">{supporting.map((photo) => <div key={photo.slug}>{renderPhoto(photo, "instructor-support-photo")}</div>)}</div>
    {viewerItems.length > 0 && <FullscreenMediaViewer items={viewerItems} selectedIndex={selectedIndex} onSelect={setSelectedIndex} open={isOpen} onClose={() => setIsOpen(false)} openerRef={openerRef} dialogLabel="Instructor photograph viewer" captionTitle="R.M. Chamindu Madushanka" />}
  </>;
}
