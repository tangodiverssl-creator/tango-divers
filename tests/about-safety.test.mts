import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { featuredInstructor, aboutSafetyPageContent, aboutSafetyMediaRecords } from "../src/content/about-safety.mts";
import { getAboutSafetyBlockers } from "../src/content/about-safety-validation.mts";
import { calculatePublicationFingerprint } from "../src/content/publication-fingerprint.mts";
import { calculateGalleryMediaApprovalFingerprint } from "../src/content/gallery-validation.mts";
import { publicationRecords } from "../src/content/records.mts";

test("the sole featured instructor preserves the supplied professional content without granting verification", () => {
  assert.equal(publicationRecords.instructors.length, 1);
  assert.equal(featuredInstructor.name, "R.M. Chamindu Madushanka");
  assert.equal(featuredInstructor.role, "PADI Open Water Scuba Instructor (OWSI)");
  assert.deepEqual(featuredInstructor.languages, ["English", "Sinhala"]);
  assert.equal(featuredInstructor.qualifications.length, 4);
  assert.equal(featuredInstructor.contentSource, "client-supplied");
  assert.equal(featuredInstructor.approval.status, "draft");
  assert.ok(Object.values(featuredInstructor.credentialVerification).every((status) => status === "pending"));
  assert.equal(featuredInstructor.trademarkAuthorization, "pending");
  assert.equal(featuredInstructor.mediaRightsStatus, "pending");
  assert.doesNotMatch(JSON.stringify(featuredInstructor), /founder|owner|chief executive|managing director/i);
});

test("the client-supplied portrait remains unapproved while missing supporting originals block publication", () => {
  const blockers = getAboutSafetyBlockers(aboutSafetyPageContent, publicationRecords);
  assert.ok(blockers.some((blocker) => blocker.includes("independent owsi verification")));
  assert.ok(blockers.some((blocker) => blocker.includes("PADI trademark")));
  assert.ok(blockers.some((blocker) => blocker.includes("instructor-portrait requires verified usage rights")));
  assert.ok(blockers.some((blocker) => blocker.includes("instructor-portrait requires separate media publication approval")));
  assert.ok(blockers.some((blocker) => blocker.includes("instructor-underwater requires an accessible local file")));
  const portrait = aboutSafetyMediaRecords.find((media) => media.slug === "instructor-portrait");
  assert.equal(portrait?.contentSource, "client-supplied");
  assert.equal(portrait?.source, "/media/about-safety/instructor/portrait.webp");
  assert.deepEqual(portrait?.dimensions, { width: 960, height: 1280 });
  assert.match(portrait?.kind === "photo" ? portrait.alt : "", /seated by the sea/);
  assert.deepEqual(featuredInstructor.supportingPhotoSlugs, ["instructor-underwater", "instructor-teaching", "instructor-preparation"]);
  assert.ok(aboutSafetyMediaRecords.every((media) => media.approval.status === "draft" && media.mediaApproval?.status === "draft"));
});

test("editorial photographs, disclosure inputs and five safety topics remain approval-bound", () => {
  const required = [aboutSafetyPageContent.heroMediaSlug, aboutSafetyPageContent.heroMobileMediaSlug, aboutSafetyPageContent.storyMediaSlug, aboutSafetyPageContent.safetyMediaSlug, aboutSafetyPageContent.equipmentMediaSlug];
  assert.equal(new Set(required).size, 5);
  assert.ok(required.every((slug) => publicationRecords.galleryMedia.some((media) => media.slug === slug && media.kind === "photo")));
  assert.equal(aboutSafetyPageContent.safetyTopics.length, 5);
  assert.ok(getAboutSafetyBlockers({ ...aboutSafetyPageContent, safetyTopics: aboutSafetyPageContent.safetyTopics.slice(0, 4) }, publicationRecords).some((blocker) => blocker.includes("five approved safety topics")));
  const pageRecord = { title: "About", description: "About", paragraphs: ["About"], aboutSafetyPage: aboutSafetyPageContent, approval: { status: "draft" } as const };
  const original = calculatePublicationFingerprint("/about-safety", pageRecord);
  assert.notEqual(calculatePublicationFingerprint("/about-safety", { ...pageRecord, aboutSafetyPage: { ...aboutSafetyPageContent, storyMediaSlug: "edited" } }), original);
});

test("page copy, instructor claims, authorization metadata and media bytes change approval fingerprints", (context) => {
  const root = mkdtempSync(join(tmpdir(), "tango-instructor-"));
  context.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(root, { recursive: true });
  const source = "/media/instructor.webp" as const;
  const filename = join(root, "instructor.webp");
  writeFileSync(filename, "original photograph bytes");
  const portraitRecord = aboutSafetyMediaRecords.find((media) => media.slug === "instructor-portrait");
  assert.ok(portraitRecord);
  const photo = { ...portraitRecord, source };
  assert.notEqual(
    calculatePublicationFingerprint("galleryMedia/instructor-portrait", portraitRecord),
    calculatePublicationFingerprint("galleryMedia/instructor-portrait", { ...portraitRecord, contentSource: undefined }),
  );
  const firstMediaFingerprint = calculateGalleryMediaApprovalFingerprint(photo, root);
  writeFileSync(filename, "changed photograph bytes");
  assert.notEqual(calculateGalleryMediaApprovalFingerprint(photo, root), firstMediaFingerprint);
  const firstInstructorFingerprint = calculatePublicationFingerprint("instructors/chamindu-madushanka", featuredInstructor);
  assert.notEqual(calculatePublicationFingerprint("instructors/chamindu-madushanka", { ...featuredInstructor, qualifications: ["Edited qualification"] }), firstInstructorFingerprint);
  assert.notEqual(calculatePublicationFingerprint("instructors/chamindu-madushanka", { ...featuredInstructor, trademarkAuthorization: "verified" }), firstInstructorFingerprint);
  const firstPageFingerprint = calculatePublicationFingerprint("/about-safety", { title: "About", description: "About", paragraphs: ["About"], aboutSafetyPage: aboutSafetyPageContent, approval: { status: "draft" } });
  assert.notEqual(calculatePublicationFingerprint("/about-safety", { title: "About", description: "About", paragraphs: ["About"], aboutSafetyPage: { ...aboutSafetyPageContent, heroHeading: "Edited" }, approval: { status: "draft" } }), firstPageFingerprint);
});

test("invalid instructor media references are rejected", () => {
  const records = { ...publicationRecords, instructors: [{ ...featuredInstructor, portraitSlug: "missing-original" }] };
  assert.ok(getAboutSafetyBlockers(aboutSafetyPageContent, records).some((blocker) => blocker.includes("registered photograph or logo for missing-original")));
  assert.ok(getAboutSafetyBlockers({ ...aboutSafetyPageContent, faqSlugs: ["missing-faq"] }, publicationRecords).some((blocker) => blocker.includes("registered FAQ")));
  assert.ok(getAboutSafetyBlockers({ ...aboutSafetyPageContent, safetyTopics: [] }, publicationRecords).some((blocker) => blocker.includes("complete business, safety")));
});
