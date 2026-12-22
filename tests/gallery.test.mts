import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { galleryCategories, galleryHeroMedia, galleryPageContent, sampleGalleryMedia } from "../src/content/gallery.mts";
import { publicationRecords } from "../src/content/records.mts";
import { sitePages } from "../src/content/pages.mts";
import { getGalleryPageBlockers, calculateGalleryMediaApprovalFingerprint } from "../src/content/gallery-validation.mts";
import { calculatePublicationFingerprint } from "../src/content/publication-fingerprint.mts";
import { filterGalleryMedia, initialGalleryCount, moveGalleryIndex, nextGalleryLimit, visibleGalleryMedia } from "../src/lib/gallery-collection.mts";
import type { GalleryMedia } from "../src/types/content.ts";

test("fifteen draft photos and three draft videos have unique identities and ordered slots", () => {
  assert.equal(sampleGalleryMedia.filter((record) => record.kind === "photo").length, 15);
  assert.equal(sampleGalleryMedia.filter((record) => record.kind === "video").length, 3);
  assert.equal(new Set(sampleGalleryMedia.map((record) => record.slug)).size, 18);
  assert.equal(new Set(sampleGalleryMedia.map((record) => record.id)).size, 18);
  assert.deepEqual(sampleGalleryMedia.map((record) => record.displayOrder), Array.from({ length: 18 }, (_, index) => index + 1));
  assert.ok(sampleGalleryMedia.every((record) => record.demonstration && record.approval.status === "draft" && record.mediaApproval?.status === "draft" && record.rights?.status === "pending"));
  assert.equal(galleryHeroMedia.length, 2);
  assert.ok([...sampleGalleryMedia.filter((record) => record.kind === "photo"), ...galleryHeroMedia].every((record) => record.stockProvenance?.platform === "Unsplash" && record.stockProvenance.temporary && record.approval.status === "draft"));
});

test("stock source metadata is approval-bound and invalid provenance blocks release", (context) => {
  const media = sampleGalleryMedia.find((record) => record.slug === "gallery-underwater-01")!;
  const directory = mkdtempSync(join(tmpdir(), "tango-gallery-stock-"));
  context.after(() => rmSync(directory, { recursive: true, force: true }));
  mkdirSync(join(directory, "gallery", "photos", "underwater"), { recursive: true });
  writeFileSync(join(directory, "gallery", "photos", "underwater", "underwater-01.webp"), "fixture image bytes");
  const fingerprint = calculatePublicationFingerprint(`galleryMedia/${media.slug}`, media, directory);
  assert.notEqual(calculatePublicationFingerprint(`galleryMedia/${media.slug}`, { ...media, stockProvenance: { ...media.stockProvenance!, creator: "Different creator" } }, directory), fingerprint);
  const invalid: GalleryMedia = { ...media, stockProvenance: { ...media.stockProvenance!, licenseUrl: "https://invalid.example/license" } };
  const records = { ...publicationRecords, galleryMedia: publicationRecords.galleryMedia.map((record) => record.slug === media.slug ? invalid : record) };
  assert.ok(getGalleryPageBlockers(galleryPageContent, records).some((blocker) => blocker.includes("requires valid stock provenance")));
});

test("three silent stock videos retain draft status and accurate media metadata", () => {
  const videos = sampleGalleryMedia.filter((record) => record.kind === "video");
  assert.equal(videos.length, 3);
  assert.deepEqual(videos.map((record) => record.durationSeconds), [13.48, 8.008, 18.018]);
  assert.ok(videos.every((record) => record.stockProvenance?.platform === "Pexels" && record.stockProvenance.temporary && record.audioStatus === "silent" && !record.captions && record.poster?.startsWith("/media/gallery/videos/posters/") && record.description?.trim() && record.demonstration && record.approval.status === "draft"));
});

test("video and poster bytes invalidate media approval; unreviewed audio needs captions", (context) => {
  const media = sampleGalleryMedia.find((record) => record.slug === "gallery-video-underwater-01")!;
  if (media.kind !== "video") throw new Error("Expected a video fixture");
  const directory = mkdtempSync(join(tmpdir(), "tango-gallery-video-"));
  context.after(() => rmSync(directory, { recursive: true, force: true }));
  mkdirSync(join(directory, "gallery", "videos", "clips"), { recursive: true });
  mkdirSync(join(directory, "gallery", "videos", "posters"), { recursive: true });
  const videoPath = join(directory, "gallery", "videos", "clips", "underwater-01.mp4");
  const posterPath = join(directory, "gallery", "videos", "posters", "underwater-01.webp");
  writeFileSync(videoPath, "original video bytes");
  writeFileSync(posterPath, "original poster bytes");
  const original = calculateGalleryMediaApprovalFingerprint(media, directory);
  writeFileSync(videoPath, "edited video bytes");
  assert.notEqual(calculateGalleryMediaApprovalFingerprint(media, directory), original);
  writeFileSync(videoPath, "original video bytes");
  writeFileSync(posterPath, "edited poster bytes");
  assert.notEqual(calculateGalleryMediaApprovalFingerprint(media, directory), original);
  const unreviewedAudio: GalleryMedia = { ...media, audioStatus: "meaningful", captions: undefined };
  const records = { ...publicationRecords, galleryMedia: publicationRecords.galleryMedia.map((record) => record.slug === media.slug ? unreviewedAudio : record) };
  assert.ok(getGalleryPageBlockers(galleryPageContent, records).some((blocker) => blocker.includes("requires captions for meaningful or unreviewed audio")));
});

test("filters include videos, multi-category records and an empty category safely", () => {
  assert.equal(filterGalleryMedia(sampleGalleryMedia, "all").length, 18);
  assert.equal(filterGalleryMedia(sampleGalleryMedia, "videos").length, 3);
  assert.equal(filterGalleryMedia(sampleGalleryMedia, "underwater").length, 6);
  assert.equal(filterGalleryMedia(sampleGalleryMedia, "marine-life").length, 5);
  assert.equal(filterGalleryMedia(sampleGalleryMedia, "behind-the-scenes").length, 2);
  assert.equal(filterGalleryMedia([], "marine-life").length, 0);
  assert.equal(galleryCategories.length, 7);
});

test("initial limit, filter reset, load more and viewer wrapping stay within visible records", () => {
  assert.equal(visibleGalleryMedia(sampleGalleryMedia, "all", initialGalleryCount).length, 12);
  assert.equal(nextGalleryLimit(initialGalleryCount, sampleGalleryMedia.length), 18);
  assert.equal(nextGalleryLimit(initialGalleryCount, 15), 15);
  assert.equal(visibleGalleryMedia(sampleGalleryMedia, "videos", initialGalleryCount).length, 3);
  assert.equal(moveGalleryIndex(0, -1, 12), 11);
  assert.equal(moveGalleryIndex(11, 1, 12), 0);
  assert.equal(moveGalleryIndex(0, 1, 1), 0);
  assert.equal(moveGalleryIndex(0, 1, 0), 0);
});

test("gallery page and media fingerprint changes invalidate approval", (context) => {
  const page = sitePages["/gallery"];
  const original = calculatePublicationFingerprint("/gallery", page);
  assert.notEqual(calculatePublicationFingerprint("/gallery", { ...page, galleryPage: { ...galleryPageContent, mediaSlugs: galleryPageContent.mediaSlugs.slice(1) } }), original);
  const record = sampleGalleryMedia[0];
  const directory = mkdtempSync(join(tmpdir(), "tango-gallery-copy-"));
  context.after(() => rmSync(directory, { recursive: true, force: true }));
  const photoPath = join(directory, "gallery", "photos", "underwater");
  mkdirSync(photoPath, { recursive: true });
  writeFileSync(join(photoPath, "underwater-01.webp"), "fixture bytes");
  assert.notEqual(calculatePublicationFingerprint(`galleryMedia/${record.slug}`, { ...record, title: "Edited title" }, directory), calculatePublicationFingerprint(`galleryMedia/${record.slug}`, record, directory));
});

test("gallery validation rejects draft rights, duplicate IDs, missing references and invalid dimensions", () => {
  const blockers = getGalleryPageBlockers(galleryPageContent, publicationRecords);
  assert.ok(blockers.some((blocker) => blocker.includes("requires verified usage rights")));
  assert.ok(blockers.some((blocker) => blocker.includes("separate media publication approval")));
  const missingFile: GalleryMedia = { ...sampleGalleryMedia[0], source: "/media/gallery/photos/missing-fixture.webp" };
  const missingRecords = { ...publicationRecords, galleryMedia: publicationRecords.galleryMedia.map((record) => record.slug === missingFile.slug ? missingFile : record) };
  assert.ok(getGalleryPageBlockers(galleryPageContent, missingRecords).some((blocker) => blocker.includes("available, accessible local media")));
  const duplicate: GalleryMedia = { ...sampleGalleryMedia[1], id: sampleGalleryMedia[0].id, dimensions: { width: 0, height: 900 } };
  const records = { ...publicationRecords, galleryMedia: publicationRecords.galleryMedia.map((record) => record.slug === duplicate.slug ? duplicate : record) };
  const changed = getGalleryPageBlockers({ ...galleryPageContent, mediaSlugs: [...galleryPageContent.mediaSlugs, "missing-media"] }, records);
  assert.ok(changed.some((blocker) => blocker.includes("unique stable ID")));
  assert.ok(changed.some((blocker) => blocker.includes("invalid dimensions")));
  assert.ok(changed.some((blocker) => blocker.includes("missing media missing-media")));
});

test("separate media approval fingerprint changes when media bytes or rights change", (context) => {
  const directory = mkdtempSync(join(tmpdir(), "tango-gallery-"));
  context.after(() => rmSync(directory, { recursive: true, force: true }));
  mkdirSync(join(directory, "gallery"));
  const filename = join(directory, "gallery", "photo.webp");
  writeFileSync(filename, "original fixture bytes");
  const media: GalleryMedia = { ...sampleGalleryMedia[0], source: "/media/gallery/photo.webp" };
  const original = calculateGalleryMediaApprovalFingerprint(media, directory);
  writeFileSync(filename, "changed fixture bytes");
  assert.notEqual(calculateGalleryMediaApprovalFingerprint(media, directory), original);
  writeFileSync(filename, "original fixture bytes");
  assert.notEqual(calculateGalleryMediaApprovalFingerprint({ ...media, rights: { status: "verified", owner: "Fixture owner", evidenceReference: "FIXTURE-001" } }, directory), original);
  assert.equal(readFileSync(filename, "utf8"), "original fixture bytes");
});
