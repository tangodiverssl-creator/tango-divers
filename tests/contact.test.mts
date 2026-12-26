import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { businessConfig, availableSocialLinks } from "../src/config/business.mts";
import { contactMedia } from "../src/config/media.mts";
import { isValidGoogleMapEmbedUrl } from "../src/config/google-map-embed.mts";
import { contactFaqs, contactPageContent, contactMediaRecords } from "../src/content/contact.mts";
import { getContactBlockers, calculateBusinessContactFingerprint, calculateBusinessLocationFingerprint, extractGoogleMapsPin } from "../src/content/contact-validation.mts";
import { publicationRecords } from "../src/content/records.mts";
import { calculatePublicationFingerprint } from "../src/content/publication-fingerprint.mts";
import { buildWhatsAppEnquiryUrl } from "../src/lib/whatsapp.mts";

test("contact destinations reuse the configured number, email, location and social links", () => {
  const whatsapp = new URL(buildWhatsAppEnquiryUrl({ kind: "contact" }));
  assert.equal(whatsapp.origin, "https://wa.me");
  assert.equal(whatsapp.pathname, "/94726534934");
  assert.equal(whatsapp.searchParams.get("text"), "Hello Tango Divers! I'd like to enquire about scuba diving experiences in Tangalle. Could you please share more information about the available options?");
  assert.equal(`tel:${businessConfig.telephone}`, "tel:+94726534934");
  assert.equal(`mailto:${businessConfig.email}`, "mailto:chamindumax770@gmail.com");
  assert.deepEqual(availableSocialLinks.map((link) => link.label), ["Facebook", "Instagram", "TikTok"]);
  assert.equal(businessConfig.displayLocation, "Tangalle, Southern Province, Sri Lanka");
  assert.equal(businessConfig.address, null);
  assert.equal(businessConfig.operatingHours, null);
});

test("the client location links resolve to an in-bounds draft pin, without claiming a named place", () => {
  assert.equal(businessConfig.directionsUrl, businessConfig.mapLocation.originalUrl);
  assert.equal(businessConfig.mapLocation.latitude, 6.0189143);
  assert.equal(businessConfig.mapLocation.longitude, 80.7911624);
  assert.match(businessConfig.mapLocation.resolvedUrl ?? "", /!3d6\.0189143!4d80\.79116239999999/);
  assert.deepEqual(extractGoogleMapsPin(businessConfig.mapLocation.resolvedUrl), { latitude: 6.0189143, longitude: 80.79116239999999 });
  assert.equal(businessConfig.mapLocation.placeName, null);
  assert.equal(businessConfig.mapLocation.verificationStatus, "client-link-resolved");
  assert.equal(businessConfig.mapLocation.approval.status, "draft");
  assert.ok(getContactBlockers(contactPageContent, publicationRecords, businessConfig).some((blocker) => blocker.includes("coordinates require independent/client verification")));
});

test("contact map validation rejects absent, out-of-range and mismatched coordinates", () => {
  const missing = { ...businessConfig, mapLocation: { ...businessConfig.mapLocation, latitude: null } };
  const invalid = { ...businessConfig, mapLocation: { ...businessConfig.mapLocation, latitude: 91 } };
  const outside = { ...businessConfig, mapLocation: { ...businessConfig.mapLocation, latitude: 6.5 } };
  assert.ok(getContactBlockers(contactPageContent, publicationRecords, missing).some((blocker) => blocker.includes("valid client-confirmed coordinates")));
  assert.ok(getContactBlockers(contactPageContent, publicationRecords, invalid).some((blocker) => blocker.includes("valid client-confirmed coordinates")));
  assert.ok(getContactBlockers(contactPageContent, publicationRecords, outside).some((blocker) => blocker.includes("must match the resolved destination pin")));
  assert.ok(getContactBlockers(contactPageContent, publicationRecords, { ...businessConfig, mapLocation: { ...businessConfig.mapLocation, longitude: 80.8 } }).some((blocker) => blocker.includes("must match the resolved destination pin")));
  assert.equal(extractGoogleMapsPin("https://www.google.com/maps/@6.514,80.220,11z"), null);
});

test("only the reviewed Google Share embed matches the configured destination", () => {
  const { embedUrl, latitude, longitude } = businessConfig.mapLocation;
  assert.equal(isValidGoogleMapEmbedUrl(embedUrl, latitude, longitude), true);
  assert.match(embedUrl ?? "", /!5e1!/);
  assert.equal(isValidGoogleMapEmbedUrl(null, latitude, longitude), false);
  assert.equal(isValidGoogleMapEmbedUrl("https://evil.example/maps/embed?pb=!2d80.791162!3d6.018914", latitude, longitude), false);
  assert.equal(isValidGoogleMapEmbedUrl("https://www.google.com/maps/embed?pb=!2d80.1!3d6.018914", latitude, longitude), false);
  assert.equal(isValidGoogleMapEmbedUrl(embedUrl?.replace("!5e1!", "!5e0!") ?? null, latitude, longitude), false);
  assert.equal(businessConfig.mapLocation.embedLoadMode, "automatic-lazy");
  assert.ok(getContactBlockers(contactPageContent, publicationRecords, { ...businessConfig, mapLocation: { ...businessConfig.mapLocation, embedUrl: null } }).some((blocker) => blocker.includes("embed requires")));
  assert.ok(getContactBlockers(contactPageContent, publicationRecords, businessConfig).some((blocker) => blocker.includes("third-party map integration")));
});

test("contact hero and FAQ selections resolve through shared draft records", () => {
  assert.deepEqual(contactPageContent.faqSlugs, contactFaqs.map((faq) => faq.slug));
  assert.equal(contactFaqs.length, 4);
  assert.ok(contactFaqs.every((faq) => faq.approval.status === "draft"));
  assert.deepEqual(contactMediaRecords.map((media) => media.source), [contactMedia.heroDesktop, contactMedia.heroMobile]);
  assert.ok(contactMediaRecords.every((media) => media.approval.status === "draft" && media.mediaApproval?.status === "draft" && media.rights?.status === "pending"));
  assert.ok(contactMediaRecords.every((media) => existsSync(`public${media.source}`)));
  assert.ok(getContactBlockers({ ...contactPageContent, faqSlugs: ["missing-faq"] }, publicationRecords, businessConfig).some((blocker) => blocker.includes("four unique registered FAQs")));
  assert.ok(getContactBlockers({ ...contactPageContent, heroDesktopSlug: "missing-media" }, publicationRecords, businessConfig).some((blocker) => blocker.includes("registered photo missing-media")));
});

test("contact content, location and media metadata changes invalidate fingerprints", () => {
  const page = { title: "Contact", description: "Contact", paragraphs: ["Contact"], contactPage: contactPageContent, approval: { status: "draft" } as const };
  const original = calculatePublicationFingerprint("/contact", page);
  assert.notEqual(calculatePublicationFingerprint("/contact", { ...page, contactPage: { ...contactPageContent, faqSlugs: [...contactPageContent.faqSlugs].reverse() } }), original);
  const firstLocation = calculateBusinessLocationFingerprint(businessConfig);
  assert.notEqual(calculateBusinessLocationFingerprint({ ...businessConfig, mapLocation: { ...businessConfig.mapLocation, longitude: 80.791163 } }), firstLocation);
  assert.notEqual(calculateBusinessLocationFingerprint({ ...businessConfig, mapLocation: { ...businessConfig.mapLocation, embedUrl: null } }), firstLocation);
  assert.notEqual(calculateBusinessLocationFingerprint({ ...businessConfig, displayLocation: "Changed" }), firstLocation);
  const firstContact = calculateBusinessContactFingerprint(businessConfig);
  assert.notEqual(calculateBusinessContactFingerprint({ ...businessConfig, socialLinks: { ...businessConfig.socialLinks, instagram: { ...businessConfig.socialLinks.instagram, url: null } } }), firstContact);
  const media = contactMediaRecords[0];
  assert.notEqual(calculatePublicationFingerprint(`galleryMedia/${media.slug}`, { ...media, title: "Changed" }), calculatePublicationFingerprint(`galleryMedia/${media.slug}`, media));
});
