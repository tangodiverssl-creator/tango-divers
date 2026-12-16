import assert from "node:assert/strict";
import { test } from "node:test";
import { demonstrationDiveSites } from "../src/content/dive-sites.mts";
import { publicationRecords } from "../src/content/records.mts";
import { getLaunchBlockers } from "../src/content/launch-readiness.mts";
import { calculatePublicationFingerprint } from "../src/content/publication-fingerprint.mts";
import { calculateLocalMapFingerprint, getLocalMapBlockers, localMap } from "../src/config/map-provider.mts";
import { areDemonstrationMarkersOffshore, isValidFeatureCollection, isValidMapMetadata } from "../src/lib/local-map-validation.mts";
import { buildDiveSiteAction, resolveDiveSiteSelection } from "../src/lib/dive-site-selection.mts";
import { copyFileSync, mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

test("six distinct draft sites have no purported geographic coordinates", () => {
  assert.equal(demonstrationDiveSites.length, 6);
  assert.equal(new Set(demonstrationDiveSites.map((site) => site.slug)).size, 6);
  assert.equal(new Set(demonstrationDiveSites.map((site) => site.id)).size, 6);
  for (const site of demonstrationDiveSites) {
    assert.equal(site.demonstration, true);
    assert.equal(site.approval.status, "draft");
    assert.equal(site.coordinateStatus, "unverified");
    assert.equal(site.coordinates, undefined);
  }
});

test("selection accepts known slugs and safely falls back for invalid links", () => {
  assert.equal(resolveDiveSiteSelection("rocky-reef", demonstrationDiveSites), "rocky-reef");
  assert.equal(resolveDiveSiteSelection("unrecognised", demonstrationDiveSites), "shallow-coral-reef");
  assert.equal(resolveDiveSiteSelection(null, demonstrationDiveSites), "shallow-coral-reef");
  assert.equal(resolveDiveSiteSelection("anything", []), null);
});

test("draft enquiries are general; approved site enquiries encode the selected name", () => {
  const draft = buildDiveSiteAction(demonstrationDiveSites[0]);
  assert.equal(draft.isDraft, true);
  assert.doesNotMatch(new URL(draft.href).searchParams.get("text") ?? "", /Shallow Coral Reef/);
  const approved = buildDiveSiteAction({ ...demonstrationDiveSites[1], demonstration: false, coordinateStatus: "verified", coordinates: { latitude: 6.02, longitude: 80.8 }, approval: { status: "approved", approvalReference: "TEST-001", revisionFingerprint: "fixture" } });
  assert.equal(approved.isDraft, false);
  assert.match(approved.href, /Rocky%20Reef/);
  assert.match(new URL(approved.href).searchParams.get("text") ?? "", /available dates, suitable diving packages, pricing and reservation details/);
});

test("site copy, depth and media changes invalidate approval fingerprints", () => {
  const site = demonstrationDiveSites[0];
  const original = calculatePublicationFingerprint(`diveSites/${site.slug}`, site);
  for (const changed of [
    { ...site, description: "Edited description" },
    { ...site, depthMetres: { min: 6, max: 10 } },
    { ...site, mediaSlugs: ["different-photo"] },
  ]) assert.notEqual(calculatePublicationFingerprint(`diveSites/${site.slug}`, changed), original);
});

test("release validation rejects unverified coordinates, invalid depth and references", () => {
  const site = { ...demonstrationDiveSites[0], coordinates: { latitude: 99, longitude: 181 }, depthMetres: { min: 20, max: 5 }, mediaSlugs: ["missing-photo"], relatedPackageSlugs: ["missing-package"] };
  const blockers = getLaunchBlockers({ records: { ...publicationRecords, diveSites: [site] } });
  assert.ok(blockers.some((value) => value.includes("invalid coordinate ranges")));
  assert.ok(blockers.some((value) => value.includes("invalid depth range")));
  assert.ok(blockers.some((value) => value.includes("requires verified coordinates")));
  assert.ok(blockers.some((value) => value.includes("missing gallery media missing-photo")));
  assert.ok(blockers.some((value) => value.includes("missing dive package missing-package")));
  assert.ok(blockers.some((value) => value.includes("demonstration content")));
});

test("local map data is valid, offshore and remains unapproved", () => {
  const metadata = JSON.parse(readFileSync("public/map-data/tangalle/metadata.json", "utf8"));
  const land = JSON.parse(readFileSync("public/map-data/tangalle/land.geojson", "utf8"));
  assert.equal(isValidMapMetadata(metadata), true);
  assert.equal(isValidFeatureCollection(land, ["Polygon"]), true);
  assert.equal(areDemonstrationMarkersOffshore(land, metadata), true);
  assert.deepEqual(metadata.demonstrationMarkers.map((marker: { slug: string }) => marker.slug), demonstrationDiveSites.map((site) => site.slug));
  assert.ok(getLocalMapBlockers().some((blocker) => blocker.includes("requires written publication approval")));
});

test("local map approval binds data bytes and configuration", (context) => {
  const directory = mkdtempSync(join(tmpdir(), "tango-local-map-"));
  context.after(() => rmSync(directory, { recursive: true, force: true }));
  const mapDirectory = join(directory, "map-data", "tangalle");
  mkdirSync(mapDirectory, { recursive: true });
  for (const path of Object.values(localMap.files)) copyFileSync(`public${path}`, join(mapDirectory, path.split("/").at(-1)!));
  const fingerprint = calculateLocalMapFingerprint(localMap, directory);
  const approved = { ...localMap, approval: { status: "approved" as const, approvalReference: "TEST-MAP-001", revisionFingerprint: fingerprint } };
  assert.deepEqual(getLocalMapBlockers(approved, directory), []);
  const roadFile = join(mapDirectory, "roads.geojson");
  writeFileSync(roadFile, readFileSync(roadFile, "utf8") + " ");
  assert.ok(getLocalMapBlockers(approved, directory).some((blocker) => blocker.includes("fingerprint")));
  assert.notEqual(calculateLocalMapFingerprint(approved, directory), fingerprint);
  const licenseFile = join(mapDirectory, "LICENSE.txt");
  writeFileSync(licenseFile, "Incomplete notice");
  assert.ok(getLocalMapBlockers(approved, directory).some((blocker) => blocker.includes("licence notice")));
  rmSync(roadFile);
  assert.ok(getLocalMapBlockers(approved, directory).some((blocker) => blocker.includes("missing")));
  assert.ok(getLocalMapBlockers({ ...approved, sourceUrl: "https://tiles.example" }, directory).some((blocker) => blocker.includes("source")));
  assert.ok(getLocalMapBlockers({ ...approved, files: { ...approved.files, roads: "/map-data/tangalle/places.geojson" } }, directory).some((blocker) => blocker.includes("references")));
});

test("invalid metadata and inland markers are rejected", () => {
  const metadata = JSON.parse(readFileSync("public/map-data/tangalle/metadata.json", "utf8"));
  const land = JSON.parse(readFileSync("public/map-data/tangalle/land.geojson", "utf8"));
  assert.equal(isValidMapMetadata({ ...metadata, demonstrationMarkers: [{ ...metadata.demonstrationMarkers[0], latitude: 91 }] }), false);
  assert.equal(isValidMapMetadata({ ...metadata, bounds: { ...metadata.bounds, south: 7 } }), false);
  const inland = { ...metadata, demonstrationMarkers: [{ ...metadata.demonstrationMarkers[0], latitude: 6.0250847, longitude: 80.7949279 }, ...metadata.demonstrationMarkers.slice(1)] };
  assert.equal(areDemonstrationMarkersOffshore(land, inland), false);
});

test("package-to-site links reject unknown site slugs", () => {
  const divePackage = publicationRecords.divePackages[0];
  const changed = { ...divePackage, specialLocations: [{ name: "Unknown", status: "illustrative" as const, siteSlug: "unknown-site" }] };
  const blockers = getLaunchBlockers({ records: { ...publicationRecords, divePackages: [changed] } });
  assert.ok(blockers.some((value) => value.includes("references missing dive site unknown-site")));
});

test("video approval fingerprints change when source, poster or caption bytes change", (context) => {
  const directory = mkdtempSync(join(tmpdir(), "tango-site-media-"));
  context.after(() => rmSync(directory, { recursive: true, force: true }));
  mkdirSync(join(directory, "sample"));
  for (const filename of ["dive-video.mp4", "video-poster.webp", "captions.vtt"]) writeFileSync(join(directory, "sample", filename), `original ${filename}`);
  const media = { slug: "sample-video", kind: "video" as const, title: "Fixture video", source: "/media/sample/dive-video.mp4" as const, poster: "/media/sample/video-poster.webp" as const, captions: "/media/sample/captions.vtt" as const, approval: { status: "draft" as const } };
  const original = calculatePublicationFingerprint("galleryMedia/sample-video", media, directory);
  for (const filename of ["dive-video.mp4", "video-poster.webp", "captions.vtt"]) {
    writeFileSync(join(directory, "sample", filename), `changed ${filename}`);
    assert.notEqual(calculatePublicationFingerprint("galleryMedia/sample-video", media, directory), original);
    writeFileSync(join(directory, "sample", filename), `original ${filename}`);
  }
});
