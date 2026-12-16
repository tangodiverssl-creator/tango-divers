import assert from "node:assert/strict";
import { test } from "node:test";
import { sampleDivePackages } from "../src/content/packages.mts";
import { sitePages } from "../src/content/pages.mts";
import { publicationRecords } from "../src/content/records.mts";
import { getLaunchBlockers } from "../src/content/launch-readiness.mts";
import { calculatePublicationFingerprint } from "../src/content/publication-fingerprint.mts";
import { formatPackagePrice } from "../src/lib/package-price.mts";
import { buildWhatsAppEnquiryUrl } from "../src/lib/whatsapp.mts";

test("sample packages have unique slugs, stable order and two independent currency values", () => {
  assert.equal(new Set(sampleDivePackages.map((record) => record.slug)).size, 3);
  assert.deepEqual(sampleDivePackages.map((record) => record.displayOrder), [1, 2, 3]);
  assert.equal(formatPackagePrice(sampleDivePackages[0].internationalPrice), "$65 USD");
  assert.match(formatPackagePrice(sampleDivePackages[0].localPrice), /LKR\s*12,000/);
  assert.equal(formatPackagePrice(undefined), "Price on enquiry");
  assert.equal(formatPackagePrice({ kind: "on-request" }), "Price on enquiry");
});

test("every package enquiry identifies its selection without quoting draft prices", () => {
  for (const divePackage of sampleDivePackages) {
    const url = new URL(buildWhatsAppEnquiryUrl({ kind: "package", packageName: divePackage.name }));
    assert.equal(`${url.origin}${url.pathname}`, "https://wa.me/94726534934");
    assert.match(url.searchParams.get("text") ?? "", new RegExp(divePackage.name));
    assert.doesNotMatch(url.searchParams.get("text") ?? "", /\$\d|LKR\s*\d/);
  }
});

test("draft packages cannot pass launch validation even with forged approval", () => {
  const divePackage = sampleDivePackages[0];
  const forged = { ...divePackage, approval: { status: "approved" as const, approvalReference: "FIXTURE-001", revisionFingerprint: calculatePublicationFingerprint(`divePackages/${divePackage.slug}`, divePackage) } };
  const records = { ...publicationRecords, divePackages: [forged] };
  assert.ok(getLaunchBlockers({ records }).some((blocker) => blocker.includes(`divePackages/${divePackage.slug} is demonstration content`)));
});

test("price, copy and media selection edits invalidate package approval fingerprints", () => {
  const divePackage = sampleDivePackages[0];
  const original = calculatePublicationFingerprint(`divePackages/${divePackage.slug}`, divePackage);
  for (const changed of [
    { ...divePackage, internationalPrice: { kind: "fixed" as const, amount: 66, currency: "USD" as const } },
    { ...divePackage, description: `${divePackage.description} Changed.` },
    { ...divePackage, mediaSlugs: ["other-cover"] },
  ]) assert.notEqual(calculatePublicationFingerprint(`divePackages/${divePackage.slug}`, changed), original);
});

test("changing disclosure labels invalidates the package page approval fingerprint", () => {
  const page = sitePages["/dive-packages"];
  const original = calculatePublicationFingerprint("/dive-packages", page);
  const changed = { ...page, packagesPage: { ...page.packagesPage, labels: { ...page.packagesPage.labels, hideDetails: "Different expanded label" } } };
  assert.notEqual(calculatePublicationFingerprint("/dive-packages", changed), original);
});

test("invalid media references and invalid dual prices are blocked", () => {
  const divePackage = sampleDivePackages[0];
  const records = { ...publicationRecords, divePackages: [{ ...divePackage, mediaSlugs: ["missing-photo"], internationalPrice: { kind: "fixed" as const, amount: -1, currency: "USD" as const } }] };
  const blockers = getLaunchBlockers({ records });
  assert.ok(blockers.some((blocker) => blocker.includes("references missing gallery media missing-photo")));
  assert.ok(blockers.some((blocker) => blocker.includes("invalid international price")));
});
