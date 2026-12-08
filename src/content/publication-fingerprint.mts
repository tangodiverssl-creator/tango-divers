import { createHash } from "node:crypto";
import { lstatSync, readFileSync, realpathSync, statSync } from "node:fs";
import { isAbsolute, relative, resolve } from "node:path";
import type { SitePage } from "./pages.mts";
import type { PublicationRecords } from "./records.mts";

type PublicationContent = SitePage | PublicationRecords[keyof PublicationRecords][number];

export function mediaFileFingerprint(mediaPath: string, mediaDirectory: string, prefix = "/media/"): string {
  const segments = mediaPath.slice(prefix.length).split("/");
  if (!mediaPath.startsWith(prefix) || segments.some((segment) => !/^[a-z\d][a-z\d._-]*$/i.test(segment))) {
    throw new Error(`Invalid local media path: ${mediaPath}.`);
  }

  try {
    if (!lstatSync(mediaDirectory).isDirectory()) throw new Error("Invalid media directory.");
    const mediaRoot = realpathSync(mediaDirectory);
    const filename = realpathSync(resolve(mediaRoot, ...segments));
    const relativeFilename = relative(mediaRoot, filename);
    if (isAbsolute(relativeFilename) || relativeFilename.split(/[\\/]/)[0] === ".." ||
        !statSync(filename).isFile()) {
      throw new Error("Media is outside the media directory or is not a file.");
    }
    return createHash("sha256").update(readFileSync(filename)).digest("hex");
  } catch {
    throw new Error(`Missing or inaccessible media file: ${mediaPath}.`);
  }
}

export function calculatePublicationFingerprint(
  contentIdentifier: string,
  record: PublicationContent,
  mediaDirectory = "public/media",
): string {
  const content = Object.fromEntries(Object.entries(record).filter(([field]) => field !== "approval"));
  const mediaPaths = "source" in record
    ? [record.source, ...(record.kind === "video" ? [record.poster, record.captions] : [])]
    : [];
  const mediaFingerprints = mediaPaths
    .filter((mediaPath) => mediaPath !== undefined)
    .map((mediaPath) => ({ mediaPath, sha256: mediaFileFingerprint(mediaPath, mediaDirectory) }));

  // Sorting object keys makes field reordering harmless. Array order remains
  // significant because it affects published copy and media presentation.
  const revision = JSON.stringify({ contentIdentifier, content, mediaFingerprints }, (_field, value: unknown) => {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      const sortedKeys = Object.keys(value).sort();
      const fields = value as Record<string, unknown>;
      return Object.fromEntries(sortedKeys.map((key) => [key, fields[key]]));
    }
    return value;
  });
  return createHash("sha256").update(revision).digest("hex");
}
