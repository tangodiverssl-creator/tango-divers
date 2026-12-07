# Content guide

## Business details

Update [business.mts](../src/config/business.mts) after the business confirms a change. Store the phone and WhatsApp numbers in international format. The enquiry builder derives the digits used in `wa.me` links. Set unavailable links, address, hours and logo to `null`. Social link rendering should use `availableSocialLinks`, which only returns configured, valid HTTPS destinations.

Use the [WhatsApp enquiry utility](../src/lib/whatsapp.mts) with the display name of the selected package or dive site. A website link opens WhatsApp with a prepared message. Sending it is the visitor's choice. Keep messages free of visitor details. [WhatsApp click-to-chat documentation](https://faq.whatsapp.com/5913398998672934/)

## Pages and domain records

Update [pages.mts](../src/content/pages.mts) with reviewed page copy, titles and descriptions. Store packages, sites, gallery assets, FAQs, instructors and testimonials in [records.mts](../src/content/records.mts) after approval. Use stable slugs and ensure media slugs resolve to the intended records.

| Status | Authoring meaning |
| --- | --- |
| `draft` | Proposed text or a development placeholder. Keep real drafts in private storage until ready for review. |
| `verified` | The facts and permissions have been checked. Record a non-sensitive verification reference. Publication approval is still pending. |
| `approved` | The business has supplied written approval to publish the exact revision. Record its non-sensitive approval reference and revision fingerprint. Keep the source evidence in private project storage. |

1. Replace placeholder copy and verify the facts, cross-references and rights. Use lowercase, hyphen-separated slugs unique within each collection.
2. Generate the fingerprint for the exact revision with `npm run content:fingerprint -- /dive-packages` for a page or `npm run content:fingerprint -- galleryMedia/<slug>` for a record. The other collection names are `divePackages`, `diveSites`, `faqs`, `instructors` and `testimonials`.
3. Obtain written publication approval for that revision. Put the correspondence in private storage, with its fingerprint. Set the record to `approved` and enter the fingerprint as `revisionFingerprint` and a reference such as `TD-APP-001` as `approvalReference`. References use 3–80 letters, digits, periods, underscores or hyphens and start with a letter or digit.
4. Return materially changed content to draft and renew approval. The validator hashes all published fields except the approval fields. For gallery media it also hashes the source, poster and captions where present. It checks the exact published revision against the recorded fingerprint. Verifying that the referenced written approval exists and is authentic remains a human review step.

The release check requires the registered ten App Router pages and at least one approved package, site and gallery record. Populate FAQs, instructor profiles and testimonials when approved material is available, and validate every included record. Related media slugs must resolve to gallery records. An instructor portrait must reference a photo. Update the registered route list and validation when approved features introduce new routes. Dynamic route and API handler requirements will be specified when those features are implemented.

Only add prices, site coordinates, depths, restrictions and difficulty ratings that the client verified. Use price-on-request only where supplied. Confirm exact coordinates and valid geographical ranges before adding a marker. Publish credentials and accreditation marks only with evidence and authorization. Publish only genuine testimonials with permission. Use operational policies prepared for the diving business on customer legal routes.

## Local media

Place licensed, publication-approved assets under `public/media/`. Use descriptive filenames and `/media/` paths in typed records. Keep private drafts, raw assets and license evidence in approved private storage. Check attribution requirements before publication.

When replacing a photo, update its media record and the alt text if the subject changes. A replacement at the same path still changes the fingerprint and requires renewed approval. Prepare responsive image dimensions, video posters and captions or transcripts as appropriate. Keep media URLs and associated slugs stable where possible. Review existing references before removing an old asset. Hero-specific media checks, map-required coordinates, and accessibility and content completeness rules for final layouts are release checklist items for those features.

## Phase 02 media layout

```text
public/
  brand/logo.png
  media/
    hero/
      background-desk.mp4
      background-mobile.mp4
      background-poster.webp
      background-poster-mobile.webp
    home/
    packages/
    dive-sites/
    gallery/
      photos/
      videos/
      posters/
      captions/
    about/
      team/
      equipment/
      safety/
    contact/
    shared/
  fonts/
    manrope/manrope-latin-wght-normal.woff2 + LICENSE
    inter/inter-latin-wght-normal.woff2 + LICENSE
```

These five logo/hero filenames are reserved, not supplied files. All are missing as of Phase 02; dimensions, duration, encoding and sizes cannot yet be reported. No replacement photos or videos were downloaded. Empty leaf directories contain .gitkeep; remove that marker when a directory gains a real tracked file. Parent directories need no marker. Fonts are real vendored assets, not placeholders.

The client manually supplies logo and hero media at exactly these paths. Do not rename, overwrite, delete, recompress or otherwise modify supplied assets. Inspect dimensions, file size, codecs, rights and suitability after supply. Rebuild to refresh server-rendered asset availability. Missing logo uses text with reserved dimensions; missing hero media uses the solid dark placeholder without failed requests. Keep unapproved confidential assets in private storage: public/ serves files directly regardless of component visibility. The reference status remains draft until separately verified; technical design approval is not written publication approval.

Local font inventory: Manrope Latin variable WOFF2, 24,532 bytes, SHA-256 8c2def024c1bf31aacf3624ae3c4d701269b4ec3dc765c04830839f0d36b2d9e. Inter Latin variable WOFF2, 48,256 bytes, SHA-256 3100e775e8616cd2611beecfa23a4263d7037586789b43f035236a2e6fbd4c62. Both retain their unmodified Fontsource package OFL licences; sources and versions are recorded in DESIGN_SYSTEM.md. Font updates require review of provenance, licence and layout metrics.

The legacy businessConfig.logoPath remains null for compatibility; the global shell uses the centralized media reference. Do not maintain a second active logo URL there.
