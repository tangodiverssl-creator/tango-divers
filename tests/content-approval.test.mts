import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";
import { getLaunchBlockers } from "../src/content/launch-readiness.mts";
import { requiredSitePaths, type SitePage } from "../src/content/pages.mts";
import { calculatePublicationFingerprint } from "../src/content/publication-fingerprint.mts";
import type { PublicationRecords } from "../src/content/records.mts";
import type { ContentApproval, DivePackage, DiveSite, GalleryMedia } from "../src/types/content.ts";

function createApprovedFixture(testContext: TestContext) {
  const fixtureRoot = mkdtempSync(join(tmpdir(), "tango-content-test-"));
  testContext.after(() => rmSync(fixtureRoot, { recursive: true, force: true }));
  const appDirectory = join(fixtureRoot, "app");
  const mediaDirectory = join(fixtureRoot, "media");
  mkdirSync(mediaDirectory);
  const filename = join(mediaDirectory, "fixture.png");
  writeFileSync(filename, "Fixture bytes for hashing.");

  const draft = { status: "draft" } as const;
  function approve(
    contentIdentifier: string,
    record: Parameters<typeof calculatePublicationFingerprint>[1],
  ): ContentApproval {
    return {
      status: "approved",
      approvalReference: "FIXTURE-001",
      revisionFingerprint: calculatePublicationFingerprint(contentIdentifier, record, mediaDirectory),
    };
  }

  const pages: Record<string, SitePage> = {};
  for (const pathname of requiredSitePaths) {
    const routeDirectory = join(appDirectory, pathname.slice(1));
    mkdirSync(routeDirectory, { recursive: true });
    writeFileSync(join(routeDirectory, "page.tsx"), "");
    const page = { title: `Fixture ${pathname}`, description: "Fixture description.", paragraphs: ["Fixture copy."], approval: draft };
    pages[pathname] = { ...page, approval: approve(pathname, page) };
  }

  const galleryFixture: GalleryMedia = {
    kind: "photo", slug: "fixture-photo", source: "/media/fixture.png",
    title: "Fixture photo", alt: "Fixture alternative text.", approval: draft,
  };
  const packageFixture: DivePackage = {
    slug: "fixture-package", name: "Fixture package", description: "Fixture description.",
    inclusions: ["Fixture inclusion."], mediaSlugs: ["fixture-photo"], approval: draft,
  };
  const siteFixture: DiveSite = {
    slug: "fixture-site", name: "Fixture site", description: "Fixture description.",
    mediaSlugs: ["fixture-photo"], approval: draft,
  };
  const records: PublicationRecords = {
    divePackages: [{ ...packageFixture, approval: approve("divePackages/fixture-package", packageFixture) }],
    diveSites: [{ ...siteFixture, approval: approve("diveSites/fixture-site", siteFixture) }],
    galleryMedia: [{ ...galleryFixture, approval: approve("galleryMedia/fixture-photo", galleryFixture) }],
    faqs: [],
    instructors: [],
    testimonials: [],
  };
  return { pages, records, appDirectory, mediaDirectory, filename };
}

test("the expected routes and complete approved fixture pass publication checks", (testContext) => {
  assert.deepEqual(getLaunchBlockers(createApprovedFixture(testContext)), []);
});

test("an edited page or asset invalidates previous approval", (testContext) => {
  const fixture = createApprovedFixture(testContext);
  fixture.pages["/"] = { ...fixture.pages["/"], paragraphs: ["Edited fixture copy."] };
  writeFileSync(fixture.filename, "Different bytes at the same path.");
  const blockers = getLaunchBlockers(fixture).join("\n");
  assert.match(blockers, /\/ has a missing or stale approval fingerprint/);
  assert.match(blockers, /galleryMedia\/fixture-photo has a missing or stale approval fingerprint/);
});

test("unknown routes, missing registered pages and invalid approval references block release", (testContext) => {
  const fixture = createApprovedFixture(testContext);
  const unknownRoute = join(fixture.appDirectory, "unregistered");
  mkdirSync(unknownRoute);
  writeFileSync(join(unknownRoute, "page.tsx"), "");
  delete fixture.pages["/contact"];
  rmSync(join(fixture.appDirectory, "gallery", "page.tsx"));
  fixture.pages["/"] = {
    ...fixture.pages["/"],
    approval: { status: "approved", approvalReference: " invalid ref ", revisionFingerprint: "" },
  };

  const blockers = getLaunchBlockers(fixture).join("\n");
  assert.match(blockers, /\/unregistered is an unregistered/);
  assert.match(blockers, /\/contact is missing from the required page registry/);
  assert.match(blockers, /\/gallery is registered but has no App Router page/);
  assert.match(blockers, /needs a valid approval reference/);
});

test("invalid fields, duplicate slugs and missing media links block release", (testContext) => {
  const fixture = createApprovedFixture(testContext);
  const packageRecord = fixture.records.divePackages[0];
  const records = {
    ...fixture.records,
    divePackages: [packageRecord, { ...packageRecord, name: "", mediaSlugs: ["missing-photo"] }],
    diveSites: [],
    faqs: [{
      slug: "Invalid Slug", question: "Fixture question", answer: "Fixture answer",
      approval: { status: "verified" as const, verificationReference: "FIXTURE-002" },
    }],
  };
  const blockers = getLaunchBlockers({ ...fixture, records }).join("\n");
  assert.match(blockers, /diveSites requires at least one production record/);
  assert.match(blockers, /fixture-package has a duplicate slug/);
  assert.match(blockers, /fixture-package requires a name, description and inclusions/);
  assert.match(blockers, /references missing gallery media missing-photo/);
  assert.match(blockers, /faqs\/Invalid Slug has an invalid slug/);
  assert.match(blockers, /faqs\/Invalid Slug requires written publication approval/);
});

test("approval fingerprints ignore property order and reject unsafe or missing media files", (testContext) => {
  const { pages, records, mediaDirectory, filename } = createApprovedFixture(testContext);
  const { title, description, paragraphs, approval } = pages["/"];
  assert.equal(
    calculatePublicationFingerprint("/", { title, description, paragraphs, approval }),
    calculatePublicationFingerprint("/", { approval, paragraphs, description, title }),
  );
  const galleryRecord = records.galleryMedia[0];
  assert.throws(
    () => calculatePublicationFingerprint("galleryMedia/fixture-photo", { ...galleryRecord, source: "/media/../private.pdf" }, mediaDirectory),
    /Invalid local media path/,
  );
  rmSync(filename);
  assert.throws(
    () => calculatePublicationFingerprint("galleryMedia/fixture-photo", galleryRecord, mediaDirectory),
    /Missing or inaccessible media file/,
  );
});
