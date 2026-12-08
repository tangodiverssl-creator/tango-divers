# Content guide

## Business details

Update [business.mts](../src/config/business.mts) after the business confirms a change. Store the phone and WhatsApp numbers in international format. The enquiry builder derives the digits used in `wa.me` links. Set unavailable links, address and hours to `null`. Social link rendering should use `availableSocialLinks`, which only returns configured, valid HTTPS destinations.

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

When replacing a photo, update its media record and the alt text if the subject changes. A replacement at the same path still changes the fingerprint and requires renewed approval. Prepare responsive image dimensions, video posters and captions or transcripts as appropriate. Keep media URLs and associated slugs stable where possible. Review existing references before removing an old asset. Brand/hero fingerprints and public-file inventory checks are enforced now; map-required coordinates and final content completeness remain future release checks.

## Phase 02 media layout

```text
public/
  brand/logo.png       # preserved source master
  brand/logo.webp      # presentation derivative
  media/
    hero/
      background-desktop.mp4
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

All logo/hero assets are supplied. The accepted filename is background-desktop.mp4. Preserve original media; do not rename or recompress hero assets. Empty leaf directories retain .gitkeep; the redundant markers in populated brand and hero directories have been removed. No original was deleted or moved.

Central configuration uses logo.webp and the four supplied hero files. Draft assets remain available for authorized local/QA review. Missing logo falls back to the wordmark; missing video leaves its poster; missing all media leaves the dark section. Rebuild after replacements. Everything under public/ is directly accessible, so never put confidential drafts there. Read the release-input procedure in ARCHITECTURE.md.

Local font inventory: Manrope Latin variable WOFF2, 24,532 bytes, SHA-256 8c2def024c1bf31aacf3624ae3c4d701269b4ec3dc765c04830839f0d36b2d9e. Inter Latin variable WOFF2, 48,256 bytes, SHA-256 3100e775e8616cd2611beecfa23a4263d7037586789b43f035236a2e6fbd4c62. Both retain their unmodified Fontsource package OFL licences; sources and versions are recorded in DESIGN_SYSTEM.md. Font updates require review of provenance, licence and layout metrics.

The legacy businessConfig.logoPath remains null for compatibility; the global shell uses the centralized media reference. Do not maintain a second active logo URL there.

## Current media inventory and approvals

| Asset | Bytes | Dimensions | Encoding |
| --- | ---: | --- | --- |
| brand/logo.png | 2,519,658 | 1254 x 1254 | Original sRGB RGBA PNG, preserved |
| brand/logo.webp | 188,252 | 384 x 384 | Lossless VP8L WebP with alpha, preserved existing derivative |
| hero/background-desktop.mp4 | 1,718,946 | 1600 x 814 | H.264, 24fps, 7.833s, no audio |
| hero/background-mobile.mp4 | 656,560 | 486 x 860 | H.264, 24fps, 7.833s, no audio |
| hero/background-poster.webp | 57,144 | 1440 x 732 | WebP |
| hero/background-poster-mobile.webp | 25,942 | 486 x 860 | WebP |
| hero/background.mp4 | 5,598,316 | 1920 x 1080 | Unused source, H.264 24fps with audio; preserved |

Video playback was activated during the Phase 02 media follow-up. The unused background.mp4 has no application/configuration/content reference. Moving it outside public is recommended but requires approval; it was not moved. Source PNG and original video are excluded by .vercelignore and rejected by the release inventory if still present in production inputs.

Generate `npm.cmd run content:fingerprint -- siteAssets/logo`, and likewise siteAssets/desktopVideo, siteAssets/mobileVideo, siteAssets/desktopPoster and siteAssets/mobilePoster. Record written evidence privately. In config/media.mts set the matching asset approval to approved only after receiving written permission, with approvalReference and revisionFingerprint. All five are currently draft. A path or byte change invalidates the fingerprint; a verified status is not sufficient for publication. The optimized logo requires its own approval, not merely approval of the original PNG.

The existing WebP is 92.53% smaller than the PNG and provides more than 3x the largest 112px display size. Both preserve transparency and square proportions. Its origin/settings were not fabricated: it already existed at Phase 02B entry and was retained after format, visual and pixel comparison. PNG and hero originals remain unchanged.
