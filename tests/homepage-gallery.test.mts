import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { homepageContent } from "../src/content/homepage.mts";
import { publicationRecords } from "../src/content/records.mts";
import { sitePages } from "../src/content/pages.mts";
import { getHomepageBlockers } from "../src/content/homepage-validation.mts";
import { calculateGalleryMediaApprovalFingerprint } from "../src/content/gallery-validation.mts";
import { calculatePublicationFingerprint } from "../src/content/publication-fingerprint.mts";
import { hasIllustrativeHomepageGalleryPhotography } from "../src/lib/homepage-gallery.mts";

const selectedSlugs = homepageContent.gallery.mediaSlugs;
const selectedRecords = selectedSlugs.map((slug) => publicationRecords.galleryMedia.find((record) => record.slug === slug));

test("homepage selects exactly three unique, ordered Gallery photographs", () => {
  assert.deepEqual(selectedSlugs, ["gallery-diving-experiences-01", "gallery-diving-experiences-02", "gallery-marine-life-03"]);
  assert.equal(new Set(selectedSlugs).size, 3);
  assert.ok(selectedRecords.every((record) => record?.kind === "photo"));
  assert.deepEqual(getHomepageBlockers(homepageContent, publicationRecords).filter((blocker) => selectedSlugs.some((slug) => blocker.includes(slug)) || blocker.includes("exactly three") || blocker.includes("must be unique")), []);
});

test("homepage gallery validation rejects duplicates, missing records and video selections", () => {
  const withSlugs = (mediaSlugs: readonly string[]) => ({ ...homepageContent, gallery: { ...homepageContent.gallery, mediaSlugs } });
  assert.ok(getHomepageBlockers(withSlugs(selectedSlugs.slice(0, 2)), publicationRecords).some((blocker) => blocker.includes("exactly three")));
  assert.ok(getHomepageBlockers(withSlugs([selectedSlugs[0], selectedSlugs[0], selectedSlugs[1]]), publicationRecords).some((blocker) => blocker.includes("must be unique")));
  assert.ok(getHomepageBlockers(withSlugs([selectedSlugs[0], "missing-photo", selectedSlugs[2]]), publicationRecords).some((blocker) => blocker.includes("missing photo")));
  assert.ok(getHomepageBlockers(withSlugs([selectedSlugs[0], "gallery-video-marine-life-01", selectedSlugs[2]]), publicationRecords).some((blocker) => blocker.includes("missing photo")));
});

test("stock disclosure follows available selected temporary photographs", () => {
  const available = (source: string) => source === selectedRecords[0]?.source;
  assert.equal(hasIllustrativeHomepageGalleryPhotography(selectedSlugs, publicationRecords.galleryMedia, available), true);
  assert.equal(hasIllustrativeHomepageGalleryPhotography(selectedSlugs, publicationRecords.galleryMedia, () => false), false);
  assert.equal(hasIllustrativeHomepageGalleryPhotography(["missing-photo"], publicationRecords.galleryMedia, () => true), false);
  assert.equal(hasIllustrativeHomepageGalleryPhotography(selectedSlugs, publicationRecords.galleryMedia, available, true), false);
  const originalMedia = publicationRecords.galleryMedia.map((record) => selectedSlugs.includes(record.slug) ? { ...record, stockProvenance: undefined } : record);
  assert.equal(hasIllustrativeHomepageGalleryPhotography(selectedSlugs, originalMedia, () => true), false);
});

test("homepage selection and shared Gallery record or file changes invalidate fingerprints", (context) => {
  const page = sitePages["/"];
  const originalPageFingerprint = calculatePublicationFingerprint("/", page);
  assert.notEqual(calculatePublicationFingerprint("/", { ...page, homepage: { ...homepageContent, gallery: { ...homepageContent.gallery, mediaSlugs: [...selectedSlugs].reverse() } } }), originalPageFingerprint);

  const photo = selectedRecords[0]!;
  if (photo.kind !== "photo") throw new Error("Expected a selected photograph");
  const directory = mkdtempSync(join(tmpdir(), "tango-home-gallery-"));
  context.after(() => rmSync(directory, { recursive: true, force: true }));
  const relativePath = photo.source.replace(/^\/media\//, "");
  const filePath = join(directory, ...relativePath.split("/"));
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, "first photo bytes");
  const mediaFingerprint = calculateGalleryMediaApprovalFingerprint(photo, directory);
  const recordFingerprint = calculatePublicationFingerprint(`galleryMedia/${photo.slug}`, photo, directory);
  writeFileSync(filePath, "replacement photo bytes");
  assert.notEqual(calculateGalleryMediaApprovalFingerprint(photo, directory), mediaFingerprint);
  assert.notEqual(calculatePublicationFingerprint(`galleryMedia/${photo.slug}`, photo, directory), recordFingerprint);
  assert.notEqual(calculatePublicationFingerprint(`galleryMedia/${photo.slug}`, { ...photo, alt: "Updated factual description" }, directory), calculatePublicationFingerprint(`galleryMedia/${photo.slug}`, photo, directory));
});
