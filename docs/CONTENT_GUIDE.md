# Content guide

## Phase 06B About & Safety draft

The single featured instructor record is `featuredInstructor` in `src/content/about-safety.mts`. Its client-supplied wording is draft. Preserve the first-person biography, professional qualification terms and teaching philosophy. Independent credential checks, original photograph permission, PADI logo authorization and final publication approval are separate. Reserved file paths and the replacement workflow are in [ABOUT_SAFETY_MEDIA_SOURCES.md](ABOUT_SAFETY_MEDIA_SOURCES.md). Inspect photos before writing factual alt text. Do not depict Chamindu with stock photography or identify him as a business owner. Business, safety, equipment and FAQ copy is neutral draft pending business approval.

Phase 06B.1 adds draft stock media records for the About hero, safety preparation and equipment, and reuses `gallery-underwater-03` for the business introduction. Replace media through its registered path and update provenance, alternative text and rights evidence; do not copy Gallery files. The conditional “Illustrative diving photography.” notice follows selected available temporary stock records. The five safety topics and equipment information remain enquiry-oriented draft copy. The separately supplied `portrait.jpeg` and `padi-logo.webp` are unapproved source files, excluded from Git and deployment, and cannot substitute for the reserved approved paths.

Phase 06B.2 authorizes the client-supplied portrait **for restricted preview display only**. The original JPEG is retained unchanged in ignored `private/media-source/about-safety/instructor/portrait.jpeg`; use `public/media/about-safety/instructor/portrait.webp` as the registered derivative. The inspected alt text and `contentSource: "client-supplied"` are part of the media record. Do not treat display approval as photograph publication permission or separate byte-bound media approval. The three supporting originals and PADI SVG remain absent.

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

When replacing a photo, update its media record and the alt text if the subject changes. A replacement at the same path still changes the fingerprint and requires renewed approval. Prepare responsive image dimensions, video posters and captions or transcripts as appropriate. Keep media URLs and associated slugs stable where possible. Review existing references before removing an old asset. Brand/hero and local-map fingerprints, public-file inventory, verified-coordinate requirements and content completeness are release checks; their current draft blockers remain active.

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
| private/media-source/hero/background.mp4 | 5,598,316 | 1920 x 1080 | Unused source, H.264 24fps with audio; relocated unchanged |

Video playback was activated during the Phase 02 media follow-up. The unused background.mp4 had no application/configuration/content reference and was moved with explicit Phase 03 approval to private/media-source/hero/background.mp4. Its SHA-256 is unchanged. /private/ is Git/Vercel-excluded; old Git-history copies remain. The source PNG remains excluded by .vercelignore and rejected by the release inventory if present in production inputs.

Generate `npm.cmd run content:fingerprint -- siteAssets/logo`, and likewise siteAssets/desktopVideo, siteAssets/mobileVideo, siteAssets/desktopPoster and siteAssets/mobilePoster. Record written evidence privately. In config/media.mts set the matching asset approval to approved only after receiving written permission, with approvalReference and revisionFingerprint. All five are currently draft. A path or byte change invalidates the fingerprint; a verified status is not sufficient for publication. The optimized logo requires its own approval, not merely approval of the original PNG.

The existing WebP is 92.53% smaller than the PNG and provides more than 3x the largest 112px display size. Both preserve transparency and square proportions. Its origin/settings were not fabricated: it already existed at Phase 02B entry and was retained after format, visual and pixel comparison. PNG and hero originals remain unchanged.

## Homepage content and image replacement

Edit typed homepage copy/featured order in `src/content/homepage.mts`. Its data is included in the root page fingerprint (`npm.cmd run content:fingerprint -- /`). Keep draft status until written approval of that exact revision. Homepage metadata is in pages.mts and covered by the same fingerprint. The original proposal is unavailable locally; obtain it privately before claiming a fresh proposal comparison.

Reserved photo paths in `src/config/media.mts`:

| Use | Reserved public path | Suggested source and framing |
| --- | --- | --- |
| Introduction | /media/home/intro-underwater.webp | 1200 x 1500 or larger, portrait-safe crop |
| Illustrative categories | /media/packages/introductory-diving.webp; guided-diving.webp | 1600px long edge, landscape and portrait-safe crops |
| Explorer preview | /media/dive-sites/explorer-preview.webp | 1600 x 1280, no unverified map information |
| Homepage Gallery preview | Three `galleryMedia` slugs in `homepageContent.gallery.mediaSlugs` | Reuses Gallery photographs; keep source, alt text and rights in their existing records. |
| Optional final enquiry | /media/home/enquiry-background.webp | 1920px wide, crop-safe composition |
| Optional review portraits | /media/reviews/ | Genuine authorized portrait, approximately 288px for 96px display |

These are recommendations for newly supplied derivatives, not permission to modify originals. The Homepage Gallery preview now uses three existing stock photographs; other missing Homepage media still use illustrative CSS fallbacks without requesting absent paths. Keep .gitkeep only in empty reserved directories, and remove it when the directory gains tracked content.

For each real photo, add a typed galleryMedia photo record using its centralized path, descriptive factual alt text, title and draft approval. Select its slug in homepage content or the real package mediaSlugs. The Homepage Gallery requires exactly three unique photo slugs; its current order is `gallery-diving-experiences-01`, `gallery-diving-experiences-02`, `gallery-marine-life-03`. Replace a stock photo at its registered path, update factual alt text and provenance in `gallery.mts`, and rebuild; do not copy it into a separate Homepage folder. Generate `content:fingerprint -- galleryMedia/<slug>` and `content:fingerprint -- /` after selection or metadata changes, retain permission evidence privately, then record approvalReference and revisionFingerprint after written permission. Byte, path or descriptive-field changes require renewed media approval. File presence alone never grants permission. The public inventory rejects unregistered files; an approved page cannot bypass a draft media record.

Replace the three illustrative Phase 04 package records with verified real `divePackages` records and update homepage featured slugs if the selection changes. Never approve demonstration records. Add only verified duration, eligibility, inclusions and pricing; use the central WhatsApp builder. Package previews link to `/dive-packages#<slug>`; no detail routes were created.

## Phase 04 package replacement

Edit `src/content/packages.mts` for package records and page copy. Each record has a unique slug, display order, name, short and optional detailed description, experience category, total experience minutes, optional verified underwater minutes and dive count, optional location count and special locations, independent `internationalPrice` (USD) and `localPrice` (LKR), `pricingUnit: "person"`, cover-first `mediaSlugs`, optional additional photos, inclusions/exclusions/eligibility/certification/important information and approval state. `kind: "on-request"` or an absent price shows “Price on enquiry.” The current numbers, location labels and total durations are user-provided examples only; actual underwater time is unconfirmed. Local-price eligibility policy needs client and legal review.

Replace files only after inspecting the reserved paths in `src/config/media.mts`: `public/media/packages/hero/packages-hero.webp` (recommended 1920 x 1080), `packages-hero-mobile.webp` (1080 x 1440), and each package directory (`discover-scuba`, `reef-explorer`, `ultimate-ocean`) with `cover.webp`, `dive-01.webp`, `dive-02.webp` (recommended 1200 x 900). Do not overwrite user media. Update gallery records with accurate descriptions and alt text for actual approved photographs; remove a missing optional additional-photo reference if it is not used. Preserve stable aspect ratios and inspect crops at all breakpoints. The hero remains a static image, with a dark local fallback.

After verification, replace `demonstration: true` with a genuine record, remove illustrative location flags only when independently verified, and complete factual inclusions and eligibility. Fingerprint `galleryMedia/<slug>`, `divePackages/<slug>` and `/dive-packages`, retain written approval evidence privately, then enter references/fingerprints. A changed price, description, location, selected photo or photo bytes requires renewed approval. `npm run check:launch` must pass in reviewed production inputs; do not use preview labels or noindex as access control.

## Phase 05 dive-site replacement

The six records in `src/content/dive-sites.mts` are fictional examples with unverified schematic positions; do not reinterpret the percentages as latitude/longitude. For a real location, obtain client-confirmed name, coordinates, description, depth, difficulty, eligibility, restrictions and rights. Set a stable ID and slug, real `coordinates`, `coordinateStatus: "verified"`, and remove `demonstration: true` only after verification. Check related package slugs and any package special-location `siteSlug` links. The release gate rejects unverified coordinates and demonstration content even if an approval fingerprint is entered.

Media replacement paths are centralized in `diveSiteMedia`: `public/media/dive-sites/hero/dive-sites-hero.webp`; and for each of `shallow-coral-reef`, `rocky-reef`, `deep-ocean-site`, `turtle-reef`, `coral-garden`, `ocean-pinnacle`, the directory `public/media/dive-sites/<slug>/` reserves `cover.webp`, `photo-01.webp`, `photo-02.webp`, `photo-03.webp`, `dive-video.mp4`, `video-poster.webp`, `captions.vtt`. Hero 1920×1080 WebP, covers/photos 1200×900 WebP, video 1280×720 H.264 MP4 and poster 1280×720 WebP are recommendations, not permission to alter originals. Replace draft gallery descriptions/alt text with factual copy, verify video captions and permissions, then fingerprint and approve the gallery, site and page revisions. Missing files are never requested; video controls appear only when both video and poster exist.

Phase 05B serves a bounded OpenStreetMap derivative from `public/map-data/tangalle/`; `docs/MAP_DATA.md` records provenance, ODbL attribution and refresh steps. The map's six geographic marker positions are separately labelled demonstrations in `metadata.json`; they do not populate the dive-site records' approved `coordinates`. Do not use them as navigation guidance or copy them into production site fields. Obtain client-confirmed coordinates and written dataset/content/media approval before release. A byte or map-configuration change invalidates dataset approval. The local map makes no third-party runtime requests, cookies or geolocation calls; standard hosting logs can still record file requests. Any later external provider requires a new privacy, terms and attribution review.

## Phase 06A gallery replacement

`src/config/media.mts` uses these exact paths under `public/`. The two hero WebP files and 15 collection WebP files currently hold temporary Unsplash stock derivatives. Three silent Pexels sample videos and their WebP posters are available; captions remain reserved for future media that requires them. Source pages, creators, licences and sizes are recorded in `GALLERY_MEDIA_SOURCES.md`.

| Use | Replacement files | Preparation guidance |
| --- | --- | --- |
| Static hero | `media/gallery/hero/gallery-hero.webp`, `gallery-hero-mobile.webp` | Approximately 1920×1080 and 1080×1440 WebP; check text contrast and both crops. |
| Underwater | `media/gallery/photos/underwater/underwater-01.webp` through `underwater-04.webp` | Temporary stock; preserve suitable landscape/portrait crops when replacing. |
| Marine life | `media/gallery/photos/marine-life/marine-life-01.webp` through `marine-life-04.webp` | Identify actual subject in factual alt text. |
| Diving experiences | `media/gallery/photos/diving-experiences/diving-experience-01.webp` through `diving-experience-03.webp` | Obtain any needed customer/participant permissions. |
| Dive sites | `media/gallery/photos/dive-sites/dive-site-01.webp`, `dive-site-02.webp` | Do not claim an unverified location. |
| Behind the scenes | `media/gallery/photos/behind-the-scenes/behind-the-scenes-01.webp`, `behind-the-scenes-02.webp` | Verify personnel and site descriptions. |
| Three videos | `media/gallery/videos/clips/{underwater-01,marine-life-01,diving-experience-01}.mp4` | Local compatible MP4; no autoplay or preload in the grid. |
| Video posters | `media/gallery/videos/posters/{underwater-01,marine-life-01,diving-experience-01}.webp` | Derived from each local video; the play affordance appears only while video and poster are both available. |
| Captions | `media/gallery/captions/{underwater-01,marine-life-01,diving-experience-01}.vtt` | Supply synchronized captions and a suitable transcript or alternative where needed. |

The 15 photo, three video and two hero records live in `src/content/gallery.mts`, with slugs selected by `galleryPageContent`. Keep paths registered in that catalog and choose a unique stable ID, category, order and layout for each new record. Current stock records include factual alt text or video descriptions and temporary provenance; `rights` remains pending because the site's broader person/property review and written publication approval are unfinished. For client originals, replace the files and update factual title, alt text or description, dimensions, measured video duration, audio status, remove obsolete `stockProvenance` and secure private rights evidence. Remove `demonstration: true` only for genuine approved material. The hero media records require the same approvals. The three current optimized clips are silent; when replacing one with meaningful audio, supply synchronized captions and set its audio status accordingly. Do not create empty WebVTT files for silent footage. Do not overwrite a supplied original or treat a present stock file as final publication approval.

For publication, retain ownership/licence and person-permission evidence privately; set rights to verified only after review. First run `npm run content:fingerprint -- galleryMediaBytes/<slug>` and enter its written media approval. Then run `npm run content:fingerprint -- galleryMedia/<slug>` and enter written content approval; that fingerprint also binds the media-approval metadata. Finally run `npm run content:fingerprint -- /gallery` for approved page copy and selections. A changed title, selection, rights value, path or media byte requires renewed approval. The public inventory rejects unregistered files; production validation rejects missing media, draft records, pending rights or stale approvals. Rebuild after replacing media and visually test all real image crops, video captions, controls and contrast before release. See `docs/PHASE_06A_QA.md`.

Six user-provided FAQ answers remain draft in the publication catalog. Review actual business operations, obtain approval and fingerprint each `faqs/<slug>`. Editing an answer invalidates its approval. Customer testimonials require genuine quote, display attribution, private permission evidence and a record fingerprint (`testimonials/<slug>`). Optional ratings require genuine source data and an HTTPS source URL, not a guessed star count. Optional portraits require their own approved gallery record. With no approved testimonials the public section is absent; testimonials are not a mandatory release collection. No automatic rotation or external review widgets are used.

## Phase 03B hero controls

The visible hero pause button has moved to a footer motion preference button. It can stop or resume ambient video for the current page session without cookies or browser storage. Reduced motion and supported data-saving settings start with the poster and no video request. Poster assets must stay present and approved for release; replacement of either poster or video still invalidates its SHA-256 approval. The responsive breakpoint remains 767px.

## Phase 06C Contact content and location

Edit Contact copy, FAQ selections and hero media IDs in `src/content/contact.mts`; edit phone, email, social destinations and the client location in `src/config/business.mts`. Do not duplicate them in components. The client-provided short Google Maps URL resolves to a coordinate-only destination, with no named business listing or confirmed street address. Keep the original short URL for visitor-initiated directions. Recheck the actual pin and client authorization before changing `verificationStatus` to `verified`; then obtain written approval for the exact `calculateBusinessLocationFingerprint` revision. The page, FAQ records, stock media metadata and separate byte-bound media approvals also require written approval. Consult [Contact media sources](CONTACT_MEDIA_SOURCES.md) before replacing the two local hero WebPs. No stock photo establishes business premises. The four FAQ answers are drafts; confirm them with the client before publication.

Phase 06C.1 stores the Google Maps Share-generated iframe URL in the same location record. The Contact map loads only after a visitor selects Load Google Maps. Validate a replacement URL against the reviewed Google origin/path and destination coordinates; do not paste a short link, arbitrary iframe URL or API key into content. The embed requires separate fingerprint-bound third-party approval. Update the draft Privacy and Cookie Policy paragraphs in `src/content/pages.mts` when actual integration behavior changes, and obtain final business/legal approval. The Dive Site Explorer local map approval is unaffected.

Phase 06C.2 supersedes that loading behavior. The current Share-generated URL opens Satellite automatically as the map nears the viewport. Update the central location record and revalidate the exact destination and Satellite mode if replacing it; obtain renewed location and integration approvals. The Contact form options, disclosure and message text live in `src/content/contact.mts`; the typed validation and URL encoder live in `src/lib/whatsapp.mts`. Editing those publishable fields changes the Contact page fingerprint. Phone/email/social destinations have their own `calculateBusinessContactFingerprint` approval. The footer and Contact section reuse `SocialLinks`; unavailable destinations remain hidden. Form data is prepared locally and sent only when the visitor confirms it in WhatsApp. Draft Privacy and Cookie Policy paragraphs require legal approval for automatic Google loading.
