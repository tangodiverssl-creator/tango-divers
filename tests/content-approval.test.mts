import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";
import { getLaunchBlockers } from "../src/content/launch-readiness.mts";
import { requiredSitePaths, type SitePage } from "../src/content/pages.mts";
import { calculatePublicationFingerprint } from "../src/content/publication-fingerprint.mts";
import type { PublicationRecords } from "../src/content/records.mts";
import type { ContentApproval, DivePackage, DiveSite, GalleryMedia } from "../src/types/content.ts";
import { siteAssets, calculateSiteAssetFingerprint, type SiteAssets } from "../src/content/site-assets.mts";
import { homepageContent } from "../src/content/homepage.mts";
import { galleryPageContent } from "../src/content/gallery.mts";
import { calculateGalleryMediaApprovalFingerprint } from "../src/content/gallery-validation.mts";
import { aboutSafetyPageContent, featuredInstructor } from "../src/content/about-safety.mts";
import { contactFaqs, contactMediaRecords, contactPageContent } from "../src/content/contact.mts";
import { businessConfig } from "../src/config/business.mts";
import { calculateBusinessContactFingerprint, calculateBusinessLocationFingerprint } from "../src/content/contact-validation.mts";

function createApprovedFixture(testContext: TestContext) {
  const fixtureRoot = mkdtempSync(join(tmpdir(), "tango-content-test-"));
  testContext.after(() => rmSync(fixtureRoot, { recursive: true, force: true }));
  const appDirectory = join(fixtureRoot, "app");
  const publicDirectory = join(fixtureRoot, "public");
  const mediaDirectory = join(publicDirectory, "media");
  mkdirSync(mediaDirectory, { recursive: true });
  const filename = join(mediaDirectory, "fixture.png");
  writeFileSync(filename, "Fixture bytes for hashing.");
  const mapDirectory = join(publicDirectory, "map-data", "tangalle");
  mkdirSync(mapDirectory, { recursive: true });
  for (const name of ["metadata.json", "land.geojson"]) copyFileSync(join("public", "map-data", "tangalle", name), join(mapDirectory, name));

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
    const page: SitePage = { title: `Fixture ${pathname}`, description: "Fixture description.", paragraphs: ["Fixture copy."], approval: draft,
      ...(pathname === "/" ? { homepage: {
        ...homepageContent,
        introduction: { ...homepageContent.introduction, mediaSlug: "fixture-photo" },
        explorer: { ...homepageContent.explorer, mediaSlug: "fixture-photo", featuredSiteSlug: undefined },
        gallery: { ...homepageContent.gallery, mediaSlugs: ["fixture-photo", "fixture-hero-desktop", "fixture-hero-mobile"] },
        experiences: { ...homepageContent.experiences, slugs: ["fixture-package"] },
        faq: { ...homepageContent.faq, slugs: ["fixture-faq"] },
      } } : {}),
      ...(pathname === "/gallery" ? { galleryPage: { ...galleryPageContent, mediaSlugs: ["fixture-photo"], heroDesktopSlug: "fixture-hero-desktop", heroMobileSlug: "fixture-hero-mobile" } } : {}),
      ...(pathname === "/about-safety" ? { aboutSafetyPage: { ...aboutSafetyPageContent, heroMediaSlug: "fixture-about-hero", heroMobileMediaSlug: "fixture-about-hero-mobile", storyMediaSlug: "fixture-about-story", safetyMediaSlug: "fixture-about-safety", equipmentMediaSlug: "fixture-about-equipment", instructorId: "fixture-instructor", faqSlugs: ["fixture-faq"] } } : {}),
      ...(pathname === "/contact" ? { contactPage: { ...contactPageContent, heroDesktopSlug: "fixture-contact-hero", heroMobileSlug: "fixture-contact-hero-mobile" } } : {}),
    };
    pages[pathname] = { ...page, approval: approve(pathname, page) };
  }

  const galleryFixtureBase: GalleryMedia = {
    id: "fixture-photo-id", kind: "photo", slug: "fixture-photo", source: "/media/fixture.png",
    title: "Fixture photo", alt: "Fixture alternative text.", categories: ["underwater"], displayOrder: 1,
    dimensions: { width: 1200, height: 900 }, rights: { status: "verified", owner: "Test fixture", evidenceReference: "FIXTURE-RIGHTS-001" }, approval: draft,
  };
  const galleryFixture: GalleryMedia = { ...galleryFixtureBase, mediaApproval: { status: "approved", approvalReference: "FIXTURE-MEDIA-001", revisionFingerprint: calculateGalleryMediaApprovalFingerprint(galleryFixtureBase, mediaDirectory) } };
  const heroDesktopFixture: GalleryMedia = { ...galleryFixture, id: "fixture-hero-desktop-id", slug: "fixture-hero-desktop" };
  const heroMobileFixture: GalleryMedia = { ...galleryFixture, id: "fixture-hero-mobile-id", slug: "fixture-hero-mobile" };
  const approvedHeroDesktop = { ...heroDesktopFixture, mediaApproval: { status: "approved" as const, approvalReference: "FIXTURE-MEDIA-001", revisionFingerprint: calculateGalleryMediaApprovalFingerprint(heroDesktopFixture, mediaDirectory) } };
  const approvedHeroMobile = { ...heroMobileFixture, mediaApproval: { status: "approved" as const, approvalReference: "FIXTURE-MEDIA-001", revisionFingerprint: calculateGalleryMediaApprovalFingerprint(heroMobileFixture, mediaDirectory) } };
  const aboutMediaSlugs = ["fixture-about-hero", "fixture-about-hero-mobile", "fixture-about-story", "fixture-about-safety", "fixture-about-equipment", "fixture-instructor-portrait", "fixture-instructor-underwater", "fixture-instructor-teaching", "fixture-instructor-preparation", "fixture-instructor-logo"];
  const aboutMedia = aboutMediaSlugs.map((slug) => {
    const draftMedia: GalleryMedia = { ...galleryFixtureBase, id: slug, slug };
    const approvedMedia: GalleryMedia = { ...draftMedia, mediaApproval: { status: "approved", approvalReference: "FIXTURE-MEDIA-001", revisionFingerprint: calculateGalleryMediaApprovalFingerprint(draftMedia, mediaDirectory) } };
    return { ...approvedMedia, approval: approve(`galleryMedia/${slug}`, approvedMedia) };
  });
  const contactMedia = ["fixture-contact-hero", "fixture-contact-hero-mobile"].map((slug) => {
    const draftMedia: GalleryMedia = { ...galleryFixtureBase, id: slug, slug, stockProvenance: contactMediaRecords[0].stockProvenance };
    const approvedMedia: GalleryMedia = { ...draftMedia, mediaApproval: { status: "approved", approvalReference: "FIXTURE-MEDIA-001", revisionFingerprint: calculateGalleryMediaApprovalFingerprint(draftMedia, mediaDirectory) } };
    return { ...approvedMedia, approval: approve(`galleryMedia/${slug}`, approvedMedia) };
  });
  const instructorFixture = { ...featuredInstructor, id: "fixture-instructor", slug: "fixture-instructor", portraitSlug: "fixture-instructor-portrait", supportingPhotoSlugs: ["fixture-instructor-underwater", "fixture-instructor-teaching", "fixture-instructor-preparation"], certificationLogoSlug: "fixture-instructor-logo", credentialVerification: { identity: "verified", owsi: "verified", currentStatus: "verified", idc: "verified", specialty: "verified", efr: "verified" } as const, mediaRightsStatus: "verified" as const, trademarkAuthorization: "verified" as const };
  const packageFixture: DivePackage = {
    slug: "fixture-package", name: "Fixture package", description: "Fixture description.",
    inclusions: ["Fixture inclusion."], mediaSlugs: ["fixture-photo"], approval: draft,
  };
  const siteFixture: DiveSite = {
    slug: "fixture-site", name: "Fixture site", description: "Fixture description.",
    id: "fixture-site-id", coordinateStatus: "verified", coordinates: { latitude: 6.02, longitude: 80.8 },
    mediaSlugs: ["fixture-photo"], approval: draft,
  };
  const records: PublicationRecords = {
    divePackages: [{ ...packageFixture, approval: approve("divePackages/fixture-package", packageFixture) }],
    diveSites: [{ ...siteFixture, approval: approve("diveSites/fixture-site", siteFixture) }],
    galleryMedia: [
      { ...galleryFixture, approval: approve("galleryMedia/fixture-photo", galleryFixture) },
      { ...approvedHeroDesktop, approval: approve("galleryMedia/fixture-hero-desktop", approvedHeroDesktop) },
      { ...approvedHeroMobile, approval: approve("galleryMedia/fixture-hero-mobile", approvedHeroMobile) },
      ...aboutMedia,
      ...contactMedia,
    ],
    faqs: [{ slug: "fixture-faq", question: "Fixture question?", answer: "Fixture answer.", approval: approve("faqs/fixture-faq", { slug: "fixture-faq", question: "Fixture question?", answer: "Fixture answer.", approval: draft }) },
      ...contactFaqs.map((faq) => ({ ...faq, approval: approve(`faqs/${faq.slug}`, faq) }))],
    instructors: [{ ...instructorFixture, approval: approve("instructors/fixture-instructor", instructorFixture) }],
    testimonials: [],
  };
  const assets = Object.fromEntries(Object.entries(siteAssets).map(([name, asset]) => {
    const assetFile = join(publicDirectory, asset.source);
    mkdirSync(join(assetFile, ".."), { recursive: true });
    writeFileSync(assetFile, `Fixture ${name} bytes.`);
    return [name, { ...asset, approval: {
      status: "approved", approvalReference: "FIXTURE-ASSET-001",
      revisionFingerprint: calculateSiteAssetFingerprint(name, asset, publicDirectory),
    } }];
  })) as SiteAssets;
  const verifiedBusiness = { ...businessConfig, mapLocation: { ...businessConfig.mapLocation, verificationStatus: "verified" as const } };
  const approvedLocationFingerprint = calculateBusinessLocationFingerprint(verifiedBusiness);
  const business = { ...verifiedBusiness, contactMethodsApproval: { status: "approved" as const, approvalReference: "FIXTURE-CONTACT-001", revisionFingerprint: calculateBusinessContactFingerprint(verifiedBusiness) }, mapLocation: { ...verifiedBusiness.mapLocation,
    approval: { status: "approved" as const, approvalReference: "FIXTURE-LOCATION-001", revisionFingerprint: approvedLocationFingerprint },
    embedApproval: { status: "approved" as const, approvalReference: "FIXTURE-EMBED-001", revisionFingerprint: approvedLocationFingerprint } } };
  return { pages, records, assets, business, publicDirectory, appDirectory, mediaDirectory, filename };
}

test("the expected routes and complete approved fixture pass publication checks", (testContext) => {
  assert.deepEqual(getLaunchBlockers(createApprovedFixture(testContext)), []);
});

test("public release fails closed when Contact content or location approval is removed", (testContext) => {
  const fixture = createApprovedFixture(testContext);
  const contact = fixture.pages["/contact"];
  assert.ok(getLaunchBlockers({ ...fixture, pages: { ...fixture.pages, "/contact": { ...contact, contactPage: undefined } } }).some((blocker) => blocker.includes("/contact requires approved page content")));
  const business = { ...fixture.business, mapLocation: { ...fixture.business.mapLocation, approval: { status: "draft" as const } } };
  assert.ok(getLaunchBlockers({ ...fixture, business }).some((blocker) => blocker.includes("Contact business location requires written")));
  const unapprovedEmbed = { ...fixture.business, mapLocation: { ...fixture.business.mapLocation, embedApproval: { status: "draft" as const } } };
  assert.ok(getLaunchBlockers({ ...fixture, business: unapprovedEmbed }).some((blocker) => blocker.includes("third-party map integration")));
  const changedSocial = { ...fixture.business, socialLinks: { ...fixture.business.socialLinks, facebook: { ...fixture.business.socialLinks.facebook, url: "https://facebook.com/changed" as const } } };
  assert.ok(getLaunchBlockers({ ...fixture, business: changedSocial }).some((blocker) => blocker.includes("social destinations approval is stale")));
});

test("every required brand and hero asset rejects edited bytes, missing files and draft approval", (testContext) => {
  for (const [name, asset] of Object.entries(siteAssets)) {
    const fixture = createApprovedFixture(testContext);
    const assetFile = join(fixture.publicDirectory, asset.source);
    writeFileSync(assetFile, "Changed media at the same URL.");
    assert.ok(getLaunchBlockers(fixture).some((blocker) => blocker.includes(`siteAssets/${name} has a missing or stale`)));
    rmSync(assetFile);
    assert.ok(getLaunchBlockers(fixture).some((blocker) => blocker.includes(`siteAssets/${name}: Missing or inaccessible`)));
    writeFileSync(assetFile, `Fixture ${name} bytes.`);
    const assets = { ...fixture.assets, [name]: { ...asset, approval: { status: "draft" as const } } };
    assert.ok(getLaunchBlockers({ ...fixture, assets }).some((blocker) => blocker.includes(`siteAssets/${name} requires written`)));
  }
});

test("public release rejects unregistered source media and private documents", (testContext) => {
  const fixture = createApprovedFixture(testContext);
  writeFileSync(join(fixture.publicDirectory, "media", "background.mp4"), "Unused source video");
  writeFileSync(join(fixture.publicDirectory, "private.pdf"), "Confidential fixture");
  const blockers = getLaunchBlockers(fixture).join("\n");
  assert.match(blockers, /\/media\/background.mp4 is not registered/);
  assert.match(blockers, /\/private.pdf is not registered/);
});

test("missing registry entries and verified-only assets cannot authorize publication", (testContext) => {
  const fixture = createApprovedFixture(testContext);
  const incompleteAssets = Object.fromEntries(Object.entries(fixture.assets).filter(([name]) => name !== "mobilePoster")) as SiteAssets;
  assert.ok(getLaunchBlockers({ ...fixture, assets: incompleteAssets }).some((blocker) => blocker.includes("siteAssets/mobilePoster is missing")));
  const assets = { ...fixture.assets, logo: { ...fixture.assets.logo, approval: { status: "verified" as const, verificationReference: "VERIFIED-001" } } };
  assert.ok(getLaunchBlockers({ ...fixture, assets }).some((blocker) => blocker.includes("siteAssets/logo requires written publication approval")));
});

test("site asset fingerprints include paths and reject traversal and invalid approval references", (testContext) => {
  const fixture = createApprovedFixture(testContext);
  assert.throws(() => calculateSiteAssetFingerprint("logo", { ...siteAssets.logo, source: "/brand/../private.pdf" }, fixture.publicDirectory), /Invalid local media path/);
  const logo = fixture.assets.logo;
  writeFileSync(join(fixture.publicDirectory, "brand", "renamed.webp"), "Fixture logo bytes.");
  assert.notEqual(calculateSiteAssetFingerprint("logo", logo, fixture.publicDirectory), calculateSiteAssetFingerprint("logo", { ...logo, source: "/brand/renamed.webp" }, fixture.publicDirectory));
  const assets = { ...fixture.assets, logo: { ...logo, approval: { status: "approved" as const, revisionFingerprint: calculateSiteAssetFingerprint("logo", logo, fixture.publicDirectory), approvalReference: " invalid " } } };
  assert.ok(getLaunchBlockers({ ...fixture, assets }).some((blocker) => blocker.includes("siteAssets/logo needs a valid approval reference")));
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

test("homepage copy and selected media changes invalidate page approval", (testContext) => {
  const fixture = createApprovedFixture(testContext);
  const homepage = fixture.pages["/"].homepage!;
  const pages = { ...fixture.pages, "/": { ...fixture.pages["/"], homepage: { ...homepage, hero: { ...homepage.hero, heading: "Changed heading" } } } };
  assert.ok(getLaunchBlockers({ ...fixture, pages }).some((blocker) => blocker.includes("/ has a missing or stale")));
  const missingMediaPages = { ...fixture.pages, "/": { ...fixture.pages["/"], homepage: { ...homepage, gallery: { ...homepage.gallery, mediaSlugs: ["missing-photo"] } } } };
  assert.ok(getLaunchBlockers({ ...fixture, pages: missingMediaPages }).some((blocker) => blocker.includes("missing photo missing-photo")));
});

test("demonstration records cannot be released even with a fresh approval fingerprint", (testContext) => {
  const fixture = createApprovedFixture(testContext);
  const experience = { ...fixture.records.divePackages[0], demonstration: true };
  const records = { ...fixture.records, divePackages: [{ ...experience, approval: { status: "approved" as const, approvalReference: "FIXTURE-001", revisionFingerprint: calculatePublicationFingerprint(`divePackages/${experience.slug}`, experience, fixture.mediaDirectory) } }] };
  assert.ok(getLaunchBlockers({ ...fixture, records }).some((blocker) => blocker.includes("demonstration content")));
});

test("homepage requires registered content, selected FAQs and photographs", (testContext) => {
  const fixture = createApprovedFixture(testContext);
  const pages = { ...fixture.pages, "/": { ...fixture.pages["/"], homepage: undefined } };
  assert.ok(getLaunchBlockers({ ...fixture, pages }).includes("/ requires registered homepage content."));
  assert.ok(getLaunchBlockers({ ...fixture, records: { ...fixture.records, faqs: [] } }).some((blocker) => blocker.includes("missing FAQ fixture-faq")));
});

test("reviews remain optional but sourced ratings and portrait relationships are validated", (testContext) => {
  const fixture = createApprovedFixture(testContext);
  assert.deepEqual(getLaunchBlockers(fixture), []);
  const review = { slug: "fixture-review", quote: "Test fixture only", attribution: "Fixture", rating: 6, sourceUrl: "javascript:alert(1)", portraitSlug: "absent", approval: { status: "draft" as const } };
  const blockers = getLaunchBlockers({ ...fixture, records: { ...fixture.records, testimonials: [review] } }).join("\n");
  assert.match(blockers, /genuine sourced rating/);
  assert.match(blockers, /safe HTTPS/);
  assert.match(blockers, /existing portrait/);
});
