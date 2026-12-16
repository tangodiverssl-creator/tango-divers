"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import type { DiveSite } from "@/types/content";
import { buildDiveSiteAction, resolveDiveSiteSelection } from "@/lib/dive-site-selection.mts";
import { diveSitesPageContent } from "@/content/dive-sites.mts";

const GeographicalMap = dynamic(() => import("./geographical-map").then((module) => module.GeographicalMap), { ssr: false });

export interface SiteMediaSet {
  readonly photos: readonly { readonly slug: string; readonly src: string | null; readonly alt: string }[];
  readonly video: { readonly src: string; readonly poster: string; readonly captions: string | null } | null;
}

function SitePhoto({ photo, label }: { photo: SiteMediaSet["photos"][number]; label: string }) {
  return <div className="site-photo">
    {photo.src ? <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 767px) 100vw, 42vw" /> : <div className="site-photo-placeholder" aria-hidden="true" />}
    {!photo.src && <span className="site-photo-pending">{label} · photograph pending</span>}
  </div>;
}

export function SiteExplorer({ sites, mediaBySite }: { sites: readonly DiveSite[]; mediaBySite: Readonly<Record<string, SiteMediaSet>> }) {
  const [selectedDiveSiteSlug, setSelectedDiveSiteSlug] = useState(sites[0]?.slug ?? "");
  const [selectedGalleryPhotoIndex, setSelectedGalleryPhotoIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [geographicalMapStatus, setGeographicalMapStatus] = useState<"loading" | "ready" | "failed">("loading");
  const onGeographicalMapReady = useCallback(() => setGeographicalMapStatus("ready"), []);
  const onGeographicalMapFailure = useCallback(() => setGeographicalMapStatus("failed"), []);
  const galleryRef = useRef<HTMLDialogElement>(null);
  const galleryOpenerRef = useRef<HTMLButtonElement>(null);
  const galleryScrollY = useRef(0);
  const previousBodyOverflow = useRef("");
  const selectedSite = sites.find((site) => site.slug === selectedDiveSiteSlug) ?? sites[0];
  const activeMedia = mediaBySite[selectedSite.slug];
  const activePhotos = activeMedia.photos;
  const activePhoto = activePhotos[selectedGalleryPhotoIndex] ?? activePhotos[0];

  useEffect(() => {
    const readSelection = () => setSelectedDiveSiteSlug(resolveDiveSiteSelection(new URLSearchParams(window.location.search).get("site"), sites) ?? "");
    readSelection();
    window.addEventListener("popstate", readSelection);
    return () => window.removeEventListener("popstate", readSelection);
  }, [sites]);

  function selectSite(slug: string) {
    if (!sites.some((site) => site.slug === slug)) return;
    setSelectedDiveSiteSlug(slug);
    setSelectedGalleryPhotoIndex(0);
    setShowVideo(false);
    if (galleryRef.current?.open) galleryRef.current.close();
    const url = new URL(window.location.href);
    url.searchParams.set("site", slug);
    window.history.replaceState(null, "", url);
  }

  function movePhoto(direction: number) {
    setSelectedGalleryPhotoIndex((index) => (index + direction + activePhotos.length) % activePhotos.length);
  }

  function openGallery() {
    galleryOpenerRef.current = document.activeElement instanceof HTMLButtonElement ? document.activeElement : null;
    galleryScrollY.current = window.scrollY;
    previousBodyOverflow.current = document.body.style.overflow;
    galleryRef.current?.showModal();
    document.body.style.overflow = "hidden";
  }

  function closeGallery() { galleryRef.current?.close(); }

  function onGalleryClose() {
    document.body.style.overflow = previousBodyOverflow.current;
    galleryOpenerRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: galleryScrollY.current, behavior: "instant" });
  }

  useEffect(() => () => { if (galleryRef.current?.open) document.body.style.overflow = previousBodyOverflow.current; }, []);

  if (!sites.length) return <p>Verified dive-site information is pending.</p>;
  const enquiry = buildDiveSiteAction(selectedSite);

  return <section className="site-explorer-section container" id="explorer" aria-labelledby="site-explorer-heading">
    <div className="site-explorer-intro"><h2 id="site-explorer-heading">{diveSitesPageContent.explorerHeading}</h2><p>{diveSitesPageContent.explorerDescription}</p></div>
    <div className="site-explorer-grid">
      <div className="site-map-column">
        <div className="site-map" role="group" aria-label={geographicalMapStatus === "ready" ? "Tangalle coastal map with six illustrative locations" : "Illustrative coastal schematic with six selectable locations"}>
          {geographicalMapStatus !== "failed" && <GeographicalMap sites={sites} selectedSlug={selectedSite.slug} onSelect={selectSite} onReady={onGeographicalMapReady} onFailure={onGeographicalMapFailure} visible={geographicalMapStatus === "ready"} />}
          {geographicalMapStatus !== "ready" && <>
          <div className="site-map-scene" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}>
            <svg className="site-map-coast" viewBox="0 0 1000 650" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1000V105C888 90 848 132 754 121C657 111 606 175 513 154C424 135 354 190 257 177C143 163 109 220 0 205Z" fill="#dce9e5" /><path d="M0 205C109 220 143 163 257 177C354 190 424 135 513 154C606 175 657 111 754 121C848 132 888 90 1000 105" fill="none" stroke="#7caaa8" strokeWidth="4" /></svg>
            <span className="site-map-land-label">Tangalle coast · schematic</span>
            {sites.map((site, index) => <button key={site.slug} type="button" className={`site-map-marker ${selectedSite.slug === site.slug ? "site-map-marker--selected" : ""}`} style={{ left: `${site.schematicPosition?.x ?? 50}%`, top: `${site.schematicPosition?.y ?? 50}%` }} aria-label={`Select illustrative location ${index + 1}: ${site.name}`} aria-pressed={selectedSite.slug === site.slug} onClick={() => selectSite(site.slug)}>{index + 1}</button>)}
          </div>
          <div className="site-map-controls" role="group" aria-label="Schematic map controls">
            <button type="button" onClick={() => setZoom((value) => Math.min(2, +(value + .2).toFixed(1)))} aria-label="Zoom in">+</button>
            <button type="button" onClick={() => setZoom((value) => Math.max(1, +(value - .2).toFixed(1)))} aria-label="Zoom out">−</button>
            <button type="button" onClick={() => { setPan({ x: 0, y: 0 }); setZoom(1); }} aria-label="Reset map view">Reset</button>
            <button type="button" onClick={() => { setPan({ x: 0, y: 0 }); setZoom(1.1); }} aria-label="Fit all locations">Fit</button>
          </div>
          <div className="site-pan-controls" role="group" aria-label="Pan schematic map">
            <button type="button" aria-label="Pan map left" onClick={() => setPan((value) => ({ ...value, x: Math.min(100, value.x + 30) }))}>←</button>
            <button type="button" aria-label="Pan map right" onClick={() => setPan((value) => ({ ...value, x: Math.max(-100, value.x - 30) }))}>→</button>
            <button type="button" aria-label="Pan map up" onClick={() => setPan((value) => ({ ...value, y: Math.min(100, value.y + 30) }))}>↑</button>
            <button type="button" aria-label="Pan map down" onClick={() => setPan((value) => ({ ...value, y: Math.max(-100, value.y - 30) }))}>↓</button>
          </div>
          <p className="site-map-attribution">Local schematic · no external tiles</p>
          </>}
        </div>
        <p className="site-map-notice">{geographicalMapStatus === "ready" ? diveSitesPageContent.geographicalNotice : diveSitesPageContent.schematicNotice}</p>
        <p className="site-map-provider">{geographicalMapStatus === "failed" ? "Local geographical data could not be loaded. The schematic remains available." : geographicalMapStatus === "ready" ? diveSitesPageContent.localMapNotice : diveSitesPageContent.providerNotice}</p>
        <div className="site-selector"><h3>Illustrative locations</h3><div className="site-selector-list">{sites.map((site, index) => <button key={site.slug} type="button" className={selectedSite.slug === site.slug ? "site-selector-selected" : ""} aria-pressed={selectedSite.slug === site.slug} onClick={() => selectSite(site.slug)}><span>{String(index + 1).padStart(2, "0")}</span><span>{site.name}</span><small>{site.difficulty} · illustrative</small></button>)}</div><a className="site-details-jump" href="#selected-site">View selected details</a></div>
      </div>
      <article className="site-detail" id="selected-site" aria-live="polite" aria-atomic="true">
        <p className="draft-label">Illustrative location · not a verified dive site</p>
        <h3>{selectedSite.name}</h3>
        <p>{selectedSite.fullDescription ?? selectedSite.description}</p>
        <div className="site-photo-stage"><SitePhoto photo={activePhoto} label={selectedSite.name} /></div>
        <div className="site-photo-navigation"><button type="button" onClick={() => movePhoto(-1)} aria-label="Previous photograph">←</button><span aria-live="off">{selectedGalleryPhotoIndex + 1} / {activePhotos.length} · illustrative media slots</span><button type="button" onClick={() => movePhoto(1)} aria-label="Next photograph">→</button><button type="button" onClick={openGallery}>View fullscreen gallery</button></div>
        <div className="site-photo-thumbnails" aria-label="Choose photograph">{activePhotos.map((photo, index) => <button key={photo.slug} type="button" aria-label={`Show photograph ${index + 1}`} aria-pressed={index === selectedGalleryPhotoIndex} onClick={() => setSelectedGalleryPhotoIndex(index)}>{photo.src ? <Image src={photo.src} alt="" fill sizes="80px" loading="lazy" /> : <span>{index + 1}</span>}</button>)}</div>
        <dl className="site-detail-facts">{selectedSite.depthMetres && <div><dt>Illustrative depth</dt><dd>{selectedSite.depthMetres.min}–{selectedSite.depthMetres.max} m</dd></div>}{selectedSite.difficulty && <div><dt>Illustrative difficulty</dt><dd>{selectedSite.difficulty}</dd></div>}</dl>
        {selectedSite.eligibility && <p>Eligibility: {selectedSite.eligibility}</p>}{selectedSite.certificationRequirements && <p>Certification: {selectedSite.certificationRequirements}</p>}{selectedSite.restrictions && <p>Restrictions: {selectedSite.restrictions}</p>}{selectedSite.seasonalInformation && <p>Seasonal information: {selectedSite.seasonalInformation}</p>}{selectedSite.marineLifeInformation && <p>Marine life: {selectedSite.marineLifeInformation}</p>}
        {selectedSite.relatedPackageSlugs?.length ? <div><h4>Related packages</h4>{selectedSite.relatedPackageSlugs.map((slug) => <a key={slug} href={`/dive-packages#${slug}`}>{slug.replaceAll("-", " ")}</a>)}</div> : null}
        {activeMedia.video && <div className="site-video">{showVideo ? <video key={selectedSite.slug} controls preload="none" poster={activeMedia.video.poster}><source src={activeMedia.video.src} type="video/mp4" />{activeMedia.video.captions && <track kind="captions" src={activeMedia.video.captions} srcLang="en" label="English" />}</video> : <button type="button" onClick={() => setShowVideo(true)}>Load dive-site video</button>}</div>}
        <a className="action-link action-link--primary" href={enquiry.href}>{enquiry.label}</a>
        {enquiry.isDraft && <p className="draft-label">General enquiry only. This sample location is not a confirmed offering.</p>}
      </article>
    </div>
    <dialog ref={galleryRef} className="site-gallery-dialog" onClose={onGalleryClose} onKeyDown={(event) => { if (event.key === "ArrowLeft") movePhoto(-1); if (event.key === "ArrowRight") movePhoto(1); }} aria-label={`${selectedSite.name} photo gallery`}>
      <button type="button" className="site-gallery-icon-button site-gallery-close" onClick={closeGallery} aria-label="Close gallery"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg></button>
      <figure className="site-gallery-figure">
        <div className="site-gallery-stage">
          <button type="button" className="site-gallery-icon-button site-gallery-previous" onClick={() => movePhoto(-1)} aria-label="Previous gallery photograph"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
          <div className="site-gallery-image"><SitePhoto photo={activePhoto} label={selectedSite.name} /></div>
          <button type="button" className="site-gallery-icon-button site-gallery-next" onClick={() => movePhoto(1)} aria-label="Next gallery photograph"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
        <figcaption className="site-gallery-caption" aria-live="polite" aria-atomic="true">{selectedSite.name} · {selectedGalleryPhotoIndex + 1} / {activePhotos.length}</figcaption>
      </figure>
    </dialog>
  </section>;
}
