"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import type * as Leaflet from "leaflet";
import type { DiveSite } from "@/types/content";
import { localMap } from "@/config/local-map-data.mts";
import { areDemonstrationMarkersOffshore, isValidFeatureCollection, isValidMapMetadata, type LocalMapMetadata } from "@/lib/local-map-validation.mts";

interface MapProps {
  readonly sites: readonly DiveSite[];
  readonly selectedSlug: string;
  readonly onSelect: (slug: string) => void;
  readonly onReady: () => void;
  readonly onFailure: () => void;
  readonly visible: boolean;
}

export function GeographicalMap({ sites, selectedSlug, onSelect, onReady, onFailure, visible }: MapProps) {
  const mapElementRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Leaflet.Map | null>(null);
  const markersRef = useRef(new Map<string, Leaflet.Marker>());
  const selectedSlugRef = useRef(selectedSlug);
  const metadataRef = useRef<LocalMapMetadata | null>(null);
  const onSelectRef = useRef(onSelect);
  const onReadyRef = useRef(onReady);
  const onFailureRef = useRef(onFailure);

  useEffect(() => { onSelectRef.current = onSelect; onReadyRef.current = onReady; onFailureRef.current = onFailure; });
  useEffect(() => {
    let disposed = false;
    const markerRegistry = markersRef.current;
    const abort = new AbortController();
    let resizeObserver: ResizeObserver | undefined;
    async function initialize() {
      try {
        const leaflet = await import("leaflet");
        const paths = localMap.files;
        const responses = await Promise.all([paths.land, paths.roads, paths.places, paths.metadata].map((path) => fetch(path, { signal: abort.signal })));
        if (responses.some((response) => !response.ok)) throw new Error("Local map file unavailable");
        const [land, roads, places, metadata] = await Promise.all(responses.map((response) => response.json() as Promise<unknown>));
        if (disposed || !mapElementRef.current) return;
        if (!isValidFeatureCollection(land, ["Polygon", "MultiPolygon"]) || !isValidFeatureCollection(roads, ["LineString", "MultiLineString"]) || !isValidFeatureCollection(places, ["Point"]) || !isValidMapMetadata(metadata)) throw new Error("Invalid local geographical data");
        if (!areDemonstrationMarkersOffshore(land, metadata)) throw new Error("Map markers are not offshore");
        if (metadata.demonstrationMarkers.length !== sites.length || metadata.demonstrationMarkers.some((marker) => !sites.some((site) => site.slug === marker.slug))) throw new Error("Map markers do not match location records");
        metadataRef.current = metadata;
        const bounds = metadata.bounds;
        const initialBounds: Leaflet.LatLngBoundsExpression = [[bounds.south, bounds.west], [bounds.north, bounds.east]];
        const map = leaflet.map(mapElementRef.current, {
          zoomControl: false, attributionControl: false, scrollWheelZoom: false,
          minZoom: 10, maxZoom: 14, zoomSnap: .25, keyboard: true,
          // Touch drag competes with normal vertical page scrolling on phones.
          dragging: !window.matchMedia("(pointer: coarse)").matches,
          zoomAnimation: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        });
        mapRef.current = map;
        leaflet.geoJSON(land, { style: { color: "#789a96", weight: 2, fillColor: "#e5ebdd", fillOpacity: 1, interactive: false } }).addTo(map);
        leaflet.geoJSON(roads, { style: (feature) => ({ color: feature?.properties?.class === "primary" ? "#b6a893" : "#f9fbf7", weight: feature?.properties?.class === "primary" ? 3 : 2, opacity: .92, interactive: false }) }).addTo(map);
        for (const feature of places.features) {
          const name = feature.properties?.name;
          if (!feature.geometry || feature.geometry.type !== "Point" || typeof name !== "string" || !["Tangalle", "Goyambokka", "Medaketiya", "Marakolliya", "Rekawa"].includes(name)) continue;
          const [longitude, latitude] = feature.geometry.coordinates;
          leaflet.marker([latitude, longitude], { interactive: false, keyboard: false, icon: leaflet.divIcon({ className: "site-geo-place", html: `<span>${name}</span>` }) }).addTo(map);
        }
        leaflet.marker([5.991, 80.834], { interactive: false, keyboard: false, icon: leaflet.divIcon({ className: "site-geo-ocean-label", html: "Indian Ocean" }) }).addTo(map);
        for (const [index, markerPosition] of metadata.demonstrationMarkers.entries()) {
          const site = sites.find((candidate) => candidate.slug === markerPosition.slug);
          if (!site) continue;
          const marker = leaflet.marker([markerPosition.latitude, markerPosition.longitude], { keyboard: true, riseOnHover: true, icon: leaflet.divIcon({ className: "site-geo-marker", html: `<span>${index + 1}</span>`, iconSize: [44, 44], iconAnchor: [22, 22] }) }).addTo(map);
          marker.on("click", () => onSelectRef.current(site.slug));
          markerRegistry.set(site.slug, marker);
        }
        map.fitBounds(initialBounds, { padding: [12, 12], animate: false });
        // Leaflet creates marker elements after the map receives its first view.
        for (const [index, markerPosition] of metadata.demonstrationMarkers.entries()) {
          const element = markerRegistry.get(markerPosition.slug)?.getElement();
          const site = sites.find((candidate) => candidate.slug === markerPosition.slug);
          if (!element || !site) throw new Error("Map marker did not initialize");
          element.setAttribute("role", "button");
          element.setAttribute("aria-label", `Select illustrative location ${index + 1}: ${site.name}`);
          element.setAttribute("aria-pressed", String(site.slug === selectedSlugRef.current));
          element.classList.toggle("site-geo-marker--selected", site.slug === selectedSlugRef.current);
          element.addEventListener("keydown", (event) => {
            if (event.key === " " || event.key === "Enter") {
              event.preventDefault(); event.stopPropagation();
              onSelectRef.current(site.slug);
            }
          });
        }
        resizeObserver = new ResizeObserver(() => map.invalidateSize({ pan: false }));
        resizeObserver.observe(mapElementRef.current);
        onReadyRef.current();
      } catch {
        if (!disposed) {
          mapRef.current?.remove(); mapRef.current = null;
          markerRegistry.clear();
          onFailureRef.current();
        }
      }
    }
    void initialize();
    return () => {
      disposed = true;
      abort.abort();
      resizeObserver?.disconnect();
      mapRef.current?.remove();
      mapRef.current = null;
      markerRegistry.clear();
    };
  }, [sites]);

  useEffect(() => {
    selectedSlugRef.current = selectedSlug;
    for (const [slug, marker] of markersRef.current) {
      const element = marker.getElement();
      element?.classList.toggle("site-geo-marker--selected", slug === selectedSlug);
      element?.setAttribute("aria-pressed", String(slug === selectedSlug));
    }
  }, [selectedSlug]);

  function resetMap() {
    const bounds = metadataRef.current?.bounds;
    if (bounds) mapRef.current?.fitBounds([[bounds.south, bounds.west], [bounds.north, bounds.east]], { padding: [12, 12], animate: false });
  }

  function fitLocations() {
    const markerPositions = metadataRef.current?.demonstrationMarkers ?? [];
    if (!markerPositions.length) return;
    const bounds = markerPositions.map((position) => [position.latitude, position.longitude] as [number, number]);
    mapRef.current?.fitBounds(bounds, { padding: [48, 48], maxZoom: 13, animate: false });
  }

  return <div className="site-geographical-map" style={{ visibility: visible ? "visible" : "hidden" }} aria-hidden={!visible} aria-label="Local geographical map of the Tangalle coast; dive-site markers are illustrative">
    <div ref={mapElementRef} className="site-leaflet-canvas" role="region" aria-label="Tangalle coast map" aria-describedby="site-map-keyboard-help" tabIndex={0} />
    <p id="site-map-keyboard-help" className="sr-only">Focus the map and use arrow keys to pan. Use plus and minus to zoom. Map marker positions are illustrative and unverified.</p>
    <div className="site-geo-controls" role="group" aria-label="Map controls">
      <button type="button" onClick={() => mapRef.current?.zoomIn()} aria-label="Zoom in">+</button>
      <button type="button" onClick={() => mapRef.current?.zoomOut()} aria-label="Zoom out">−</button>
      <button type="button" onClick={resetMap} aria-label="Reset map view">Reset</button>
      <button type="button" onClick={fitLocations} aria-label="Fit all locations">Fit</button>
    </div>
    <p className="site-geo-attribution"><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a> · <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener noreferrer">ODbL</a> · local data</p>
  </div>;
}
