import assert from "node:assert/strict";
import { test } from "node:test";
import { businessConfig, normalizeWhatsAppNumber } from "../src/config/business.mts";
import { buildWhatsAppEnquiryUrl } from "../src/lib/whatsapp.mts";

test("general enquiries target the configured international number", () => {
  const link = new URL(buildWhatsAppEnquiryUrl());
  assert.equal(link.origin, "https://wa.me");
  assert.equal(link.pathname, `/${businessConfig.whatsappNumber.slice(1)}`);
  assert.equal(
    link.searchParams.get("text"),
    `Hi ${businessConfig.name}, I would like to enquire about diving in ${businessConfig.location}.`,
  );
  assert.equal(link.href, buildWhatsAppEnquiryUrl({ kind: "general" }));
});

test("package enquiries include the selected package name and encode delimiters", () => {
  const link = new URL(
    buildWhatsAppEnquiryUrl({ kind: "package", packageName: "  Reef & Wreck #2?  " }),
  );
  assert.match(link.search, /Reef%20%26%20Wreck%20%232%3F/);
  assert.match(link.searchParams.get("text") ?? "", /the dive package Reef & Wreck #2\?\.$/);
  assert.deepEqual([...link.searchParams.keys()], ["text"]);
  assert.equal(link.hash, "");
});

test("dive-site enquiries preserve Unicode and punctuation in the selected name", () => {
  const link = new URL(
    buildWhatsAppEnquiryUrl({ kind: "dive-site", diveSiteName: "Résumé / 海" }),
  );
  assert.match(link.search, /R%C3%A9sum%C3%A9%20%2F%20%E6%B5%B7/);
  assert.match(link.searchParams.get("text") ?? "", /diving at Résumé \/ 海 in Tangalle, Sri Lanka\./);
});

test("package and dive-site enquiries require a non-empty name", () => {
  assert.throws(
    () => buildWhatsAppEnquiryUrl({ kind: "package", packageName: " " }),
    /selected package or dive-site name/,
  );
  assert.throws(
    () => buildWhatsAppEnquiryUrl({ kind: "dive-site", diveSiteName: "" }),
    /selected package or dive-site name/,
  );
});

test("phone normalization removes formatting and rejects invalid international numbers", () => {
  assert.equal(normalizeWhatsAppNumber("+94 (72) 653-4934"), "94726534934");
  assert.throws(() => normalizeWhatsAppNumber("0726534934"), /country code/);
  assert.throws(() => normalizeWhatsAppNumber("+94726534934?text=injected"), /country code/);
});
