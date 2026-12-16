import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { mediaFileFingerprint } from "../content/publication-fingerprint.mts";
import { localMap, type LocalMapConfig } from "./local-map-data.mts";
import { isValidMapMetadata, isValidFeatureCollection, areDemonstrationMarkersOffshore } from "../lib/local-map-validation.mts";
import { diveSiteSlugs } from "./media.mts";
export { localMap } from "./local-map-data.mts";
export { isValidMapMetadata } from "../lib/local-map-validation.mts";

export function calculateLocalMapFingerprint(config: LocalMapConfig = localMap, publicDirectory = "public"): string {
  const fileHashes = Object.entries(config.files).map(([name, path]) => [name, path, mediaFileFingerprint(path, publicDirectory, "/")]);
  return createHash("sha256").update(JSON.stringify({ status: config.status, sourceUrl: config.sourceUrl, license: config.license, attribution: config.attribution, fileHashes })).digest("hex");
}

export function getLocalMapBlockers(config: LocalMapConfig = localMap, publicDirectory = "public"): string[] {
  const blockers: string[] = [];
  if (config.status !== "local" || config.sourceUrl !== "https://overpass-api.de/api/interpreter" || config.license !== "ODbL-1.0" || config.attribution !== "© OpenStreetMap contributors") blockers.push("Local map source, licence or attribution configuration requires review.");
  if (Object.entries(config.files).some(([name, path]) => path !== localMap.files[name as keyof typeof localMap.files])) blockers.push("Local map file references must match the reviewed Tangalle dataset paths.");
  try {
    const fingerprint = calculateLocalMapFingerprint(config, publicDirectory);
    const metadata: unknown = JSON.parse(readFileSync(`${publicDirectory}/map-data/tangalle/metadata.json`, "utf8"));
    const land: unknown = JSON.parse(readFileSync(`${publicDirectory}/map-data/tangalle/land.geojson`, "utf8"));
    const roads: unknown = JSON.parse(readFileSync(`${publicDirectory}/map-data/tangalle/roads.geojson`, "utf8"));
    const places: unknown = JSON.parse(readFileSync(`${publicDirectory}/map-data/tangalle/places.geojson`, "utf8"));
    const licenseNotice = readFileSync(`${publicDirectory}/map-data/tangalle/LICENSE.txt`, "utf8");
    if (!licenseNotice.includes("Open Database License (ODbL) 1.0") || !licenseNotice.includes("https://www.openstreetmap.org/copyright")) blockers.push("Local map licence notice is incomplete.");
    if (!isValidMapMetadata(metadata) || !isValidFeatureCollection(land, ["Polygon"]) || !isValidFeatureCollection(roads, ["LineString", "MultiLineString"]) || !isValidFeatureCollection(places, ["Point"])) blockers.push("Local map geometry, metadata or illustrative marker positions are invalid.");
    else {
      if (!areDemonstrationMarkersOffshore(land, metadata)) blockers.push("Illustrative map markers are not all offshore of the sourced land polygon.");
      if (diveSiteSlugs.some((slug) => !metadata.demonstrationMarkers.some((marker) => marker.slug === slug))) blockers.push("Illustrative map markers do not match registered dive sites.");
    }
    if (config.approval.status !== "approved") blockers.push("Local map dataset requires written publication approval.");
    else if (!/^[a-z\d][a-z\d._-]{2,79}$/i.test(config.approval.approvalReference) || config.approval.revisionFingerprint !== fingerprint) blockers.push("Local map dataset approval reference or fingerprint is missing or stale.");
  } catch (error) {
    blockers.push(`Local map files are missing or invalid: ${error instanceof Error ? error.message : String(error)}`);
  }
  return blockers;
}
