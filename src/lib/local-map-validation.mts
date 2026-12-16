import { localMap } from "../config/local-map-data.mts";

export interface LocalMapMetadata {
  readonly sourceUrl: string;
  readonly sourceTimestampUtc: string;
  readonly license: string;
  readonly attribution: string;
  readonly bounds: { readonly south: number; readonly west: number; readonly north: number; readonly east: number };
  readonly demonstrationMarkers: readonly { readonly slug: string; readonly latitude: number; readonly longitude: number; readonly status: "illustrative-unverified" }[];
}

export function isValidMapMetadata(value: unknown): value is LocalMapMetadata {
  if (!value || typeof value !== "object") return false;
  const metadata = value as Record<string, unknown>;
  if (metadata.sourceUrl !== localMap.sourceUrl || metadata.license !== localMap.license || metadata.attribution !== localMap.attribution) return false;
  const bounds = metadata.bounds as Record<string, unknown> | undefined;
  if (!bounds || !["south", "west", "north", "east"].every((key) => typeof bounds[key] === "number" && Number.isFinite(bounds[key]))) return false;
  if (!(Number(bounds.south) < Number(bounds.north) && Number(bounds.west) < Number(bounds.east))) return false;
  if (!(Number(bounds.south) >= -90 && Number(bounds.north) <= 90 && Number(bounds.west) >= -180 && Number(bounds.east) <= 180)) return false;
  if (typeof metadata.sourceTimestampUtc !== "string" || !/^\d{4}-\d\d-\d\dT/.test(metadata.sourceTimestampUtc)) return false;
  const markers = metadata.demonstrationMarkers;
  if (!Array.isArray(markers) || markers.length !== 6) return false;
  const slugs = new Set<string>();
  for (const marker of markers) {
    if (!marker || typeof marker !== "object") return false;
    const position = marker as Record<string, unknown>;
    if (typeof position.slug !== "string" || slugs.has(position.slug) || position.status !== "illustrative-unverified" || typeof position.latitude !== "number" || typeof position.longitude !== "number" || !Number.isFinite(position.latitude) || !Number.isFinite(position.longitude) || position.latitude <= Number(bounds.south) || position.latitude >= Number(bounds.north) || position.longitude <= Number(bounds.west) || position.longitude >= Number(bounds.east)) return false;
    slugs.add(position.slug);
  }
  return true;
}

export function isValidFeatureCollection(value: unknown, geometryTypes: readonly string[]): value is GeoJSON.FeatureCollection {
  if (!value || typeof value !== "object") return false;
  const collection = value as Record<string, unknown>;
  if (collection.type !== "FeatureCollection" || !Array.isArray(collection.features) || !collection.features.length) return false;
  return collection.features.every((feature: unknown) => {
    if (!feature || typeof feature !== "object") return false;
    const record = feature as Record<string, unknown>;
    if (record.type !== "Feature" || !record.geometry || typeof record.geometry !== "object") return false;
    const geometry = record.geometry as Record<string, unknown>;
    if (!geometryTypes.includes(String(geometry.type)) || !Array.isArray(geometry.coordinates)) return false;
    const coordinatesAreFinite = (coordinates: unknown): boolean => {
      if (!Array.isArray(coordinates) || !coordinates.length) return false;
      if (typeof coordinates[0] === "number") return coordinates.length >= 2 && coordinates.every((coordinate) => typeof coordinate === "number" && Number.isFinite(coordinate)) && Math.abs(coordinates[0]) <= 180 && Math.abs(coordinates[1]) <= 90;
      return coordinates.every(coordinatesAreFinite);
    };
    return coordinatesAreFinite(geometry.coordinates);
  });
}

export function areDemonstrationMarkersOffshore(land: GeoJSON.FeatureCollection, metadata: LocalMapMetadata): boolean {
  const polygon = land.features[0]?.geometry;
  if (!polygon || polygon.type !== "Polygon" || !polygon.coordinates[0]?.length) return false;
  const ring = polygon.coordinates[0];
  if (ring.length < 4 || ring[0][0] !== ring.at(-1)?.[0] || ring[0][1] !== ring.at(-1)?.[1]) return false;
  function insideLand(longitude: number, latitude: number): boolean {
    let inside = false;
    for (let index = 0, previous = ring.length - 1; index < ring.length; previous = index++) {
      const [x1, y1] = ring[index];
      const [x2, y2] = ring[previous];
      if ((y1 > latitude) !== (y2 > latitude) && longitude < (x2 - x1) * (latitude - y1) / (y2 - y1) + x1) inside = !inside;
    }
    return inside;
  }
  return metadata.demonstrationMarkers.every((marker) => !insideLand(marker.longitude, marker.latitude));
}
