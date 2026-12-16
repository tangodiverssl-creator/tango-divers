import { createHash } from "node:crypto";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { siteMedia, type LocalMediaReference } from "../config/media.mts";
import { mediaFileFingerprint } from "./publication-fingerprint.mts";
import type { PublicationRecords } from "./records.mts";
import { localMap } from "../config/local-map-data.mts";

export const requiredSiteAssetNames = ["logo", "desktopVideo", "mobileVideo", "desktopPoster", "mobilePoster"] as const;
export type SiteAssetName = (typeof requiredSiteAssetNames)[number];
export type SiteAssets = Readonly<Record<SiteAssetName, LocalMediaReference>>;
export const siteAssets: SiteAssets = { logo: siteMedia.logo, ...siteMedia.hero };

export function calculateSiteAssetFingerprint(name: string, asset: LocalMediaReference, publicDirectory = "public"): string {
  const sha256 = mediaFileFingerprint(asset.source, publicDirectory, "/");
  return createHash("sha256").update(JSON.stringify({ identifier: `siteAssets/${name}`, source: asset.source, sha256 })).digest("hex");
}

export function getSiteAssetBlockers(assets: SiteAssets = siteAssets, publicDirectory = "public"): string[] {
  const blockers: string[] = [];
  for (const name of requiredSiteAssetNames) {
    const asset = assets[name];
    const identifier = `siteAssets/${name}`;
    if (!asset) { blockers.push(`${identifier} is missing from the required asset registry.`); continue; }
    try {
      const fingerprint = calculateSiteAssetFingerprint(name, asset, publicDirectory);
      if (asset.approval.status !== "approved") blockers.push(`${identifier} requires written publication approval.`);
      else {
        if (!/^[a-z\d][a-z\d._-]{2,79}$/i.test(asset.approval.approvalReference)) blockers.push(`${identifier} needs a valid approval reference.`);
        if (asset.approval.revisionFingerprint !== fingerprint) blockers.push(`${identifier} has a missing or stale approval fingerprint.`);
      }
    } catch (error) {
      blockers.push(`${identifier}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  return blockers;
}

// Fonts and their licences are reviewed code dependencies, not business media.
// Every other served file must belong to the fingerprint-validated catalog.
const technicalPublicFiles = [
  "/fonts/manrope/manrope-latin-wght-normal.woff2", "/fonts/manrope/LICENSE",
  "/fonts/inter/inter-latin-wght-normal.woff2", "/fonts/inter/LICENSE",
];

export function getPublicInventoryBlockers(assets: SiteAssets, records: PublicationRecords, publicDirectory = "public"): string[] {
  const permittedPaths = new Set<string>([
    ...technicalPublicFiles,
    ...Object.values(assets).map((asset) => asset.source),
    ...Object.values(localMap.files),
    ...records.galleryMedia.flatMap((media) => [media.source, ...(media.kind === "video" ? [media.poster, media.captions].filter((path): path is `/media/${string}` => Boolean(path)) : [])]),
  ]);
  const blockers: string[] = [];
  function inspect(directory: string, prefix: string) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const filename = join(directory, entry.name);
      const publicPath = `${prefix}/${entry.name}`;
      if (entry.isSymbolicLink()) blockers.push(`${publicPath}: symbolic links are not permitted in public release inputs.`);
      else if (entry.isDirectory()) inspect(filename, publicPath);
      else if (entry.name === ".gitkeep" && statSync(filename).size === 0) continue;
      else if (!permittedPaths.has(publicPath)) blockers.push(`${publicPath} is not registered for public release. Exclude source/private files from deployment inputs.`);
    }
  }
  inspect(publicDirectory, "");
  return blockers;
}
