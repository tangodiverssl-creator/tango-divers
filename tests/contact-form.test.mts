import assert from "node:assert/strict";
import { test } from "node:test";
import { contactEnquirySubjects } from "../src/content/contact.mts";
import { buildContactFormWhatsAppUrl, buildWhatsAppEnquiryUrl, composeContactFormMessage,
  validateContactFormEnquiry, type ContactFormEnquiry } from "../src/lib/whatsapp.mts";

const valid: ContactFormEnquiry = { name: "R.M. Silva", email: "", subject: "General enquiry", message: "Could you tell me about diving options?" };

test("contact subjects and WhatsApp destination remain centralized", () => {
  assert.deepEqual(contactEnquirySubjects, ["General enquiry", "Dive packages", "First-time diving", "Dive site information", "Group enquiry", "Other"]);
  const url = new URL(buildContactFormWhatsAppUrl(valid));
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/94726534934");
  assert.equal(url.searchParams.get("text"), "Hi Tango Divers,\n\nI would like to enquire about diving in Tangalle.\n\nName: R.M. Silva\nSubject: General enquiry\n\nMessage:\nCould you tell me about diving options?\n\nThank you!");
  assert.match(buildWhatsAppEnquiryUrl(), /^https:\/\/wa\.me\/94726534934\?text=/);
});

test("optional email is included only when supplied and Unicode lines are encoded", () => {
  const message = composeContactFormMessage({ ...valid, name: "නිමල් Silva", email: " nimal@example.com ", message: "Hello!\nCan we dive? 🐢" });
  assert.match(message, /Name: නිමල් Silva/);
  assert.match(message, /Email: nimal@example.com/);
  assert.match(message, /Hello!\nCan we dive\? 🐢/);
  assert.equal(new URL(buildContactFormWhatsAppUrl({ ...valid, name: "නිමල් Silva", message: "Hello!\nCan we dive? 🐢" })).searchParams.get("text")?.includes("🐢"), true);
});

test("required, email, subject and length validation reject invalid enquiries", () => {
  assert.deepEqual(validateContactFormEnquiry({ ...valid, name: "  ", message: "\n  ", email: "bad", subject: "Unknown" }), {
    name: "Enter your full name.", email: "Enter a valid email address of 254 characters or fewer.",
    subject: "Choose a valid enquiry subject.", message: "Enter your message.",
  });
  assert.ok(validateContactFormEnquiry({ ...valid, name: "n".repeat(101) }).name);
  assert.ok(validateContactFormEnquiry({ ...valid, message: "m".repeat(1001) }).message);
  assert.ok(validateContactFormEnquiry({ ...valid, email: `${"a".repeat(250)}@example.com` }).email);
  assert.throws(() => buildContactFormWhatsAppUrl({ ...valid, subject: "Unknown" }), /Complete the required/);
});
