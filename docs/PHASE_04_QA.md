# Phase 04 — Dive Packages QA

## Scope and baseline

Phase 03 checkpoint `f5b53a9` existed with a clean working tree before Phase 04. The original private proposal is absent, so this phase followed the recorded scope and the explicit Phase 04 brief. The [reference destinations page](https://visitsrilankatours.com/destinations/) was accessible and informed only the alternating image/information rhythm. No reference text, imagery, code or branding was copied. No commit, staging, push or deployment was performed.

## Implementation

`src/app/dive-packages/page.tsx` composes the server-rendered `PackagesPage`: static image-capable hero, introduction, three alternating sample package sections, native independent `details` disclosures, and a general WhatsApp close. Mobile DOM order is image then text. The fixed header's document-level scroll padding keeps homepage package anchor destinations visible. The existing footer and back-to-top remain global; the footer motion switch remains homepage-only.

`src/content/packages.mts` contains page copy and three user-provided examples. `publicationRecords.divePackages` is the single catalog used by both this page and homepage previews. The old `homepage-drafts.mts` duplicate was removed. All examples have `demonstration: true` and draft approval. The listed 2/4/6 hours are total experience durations, **not** continuous underwater duration. Sample USD/LKR values are independently stored numeric amounts, not exchange-rate conversions or confirmed quotations. Location names are explicitly illustrative. Inclusions, exclusions, eligibility, certification and actual underwater time remain unconfirmed. The local-price eligibility policy needs client and legal review.

`formatPackagePrice` uses locale-aware `Intl.NumberFormat`, an explicit USD code and a price-on-enquiry fallback. Package WhatsApp links use the existing centralized encoded builder and include the selected package name; no sample price is sent. Disclosures support optional verified details and photographs without new routes or client JavaScript.

## Media inventory and replacement

At implementation, **none** of the eleven reserved Phase 04 WebP files was present. The hero shows a dark marine surface; cover images show labelled CSS placeholders. No missing file URL is requested. Existing logo, homepage videos/posters, fonts and private source video were not changed.

| Role | Exact path | Suggested size |
| --- | --- | --- |
| Desktop hero | `public/media/packages/hero/packages-hero.webp` | 1920 × 1080 |
| Mobile hero | `public/media/packages/hero/packages-hero-mobile.webp` | 1080 × 1440 |
| Discover cover/additional | `public/media/packages/discover-scuba/{cover,dive-01,dive-02}.webp` | 1200 × 900 each |
| Reef cover/additional | `public/media/packages/reef-explorer/{cover,dive-01,dive-02}.webp` | 1200 × 900 each |
| Ultimate cover/additional | `public/media/packages/ultimate-ocean/{cover,dive-01,dive-02}.webp` | 1200 × 900 each |

Empty directories have `.gitkeep`. `packageMedia` centralizes exact paths and draft gallery records register them for the public-file inventory. Supply licensed, verified photographs without overwriting existing user media; update factual alt text, check crops, retain permission evidence privately and fingerprint/approve every gallery record. Then replace demonstration packages with verified records and fingerprint/approve package and page revisions. File presence never grants approval.

## Release safeguards

The existing exact-revision authorization, preview `noindex`, empty draft sitemap, private exclusions and public inventory gate remain. New package validation checks fixed prices and currencies, duration/depth/count fields, unique display order, verified locations and registered photos. Package fingerprints include prices, copy, locations and media selection; gallery fingerprints include actual file bytes. The working-copy `check:launch` fails with 64 blockers, including three demonstration packages, their draft approvals, unconfirmed inclusions/locations, missing homepage photography and other existing asset/page approvals. An unauthorized `build:release` exits 1 before compilation because Vercel production signals are absent. Do not weaken this gate to publish examples.

## Browser and accessibility verification

Chrome headless QA used the existing Playwright module and local Next production server. At 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px, `/dive-packages` returned 200, had one H1, no horizontal overflow, no page errors, no unexpected third-party requests, no cookies and zero requests for missing package images. Mobile sections stacked image first. At 768px and wider, sections alternated image-left, image-right, image-left. All ten application routes returned 200. At 390px, Enter opened a focused native disclosure; Escape dismissed the modal mobile navigation; the back-to-top button appeared on scrolling and returned scroll position to 0; the interior page had no background-motion switch. Draft metadata was `noindex, nofollow`. Focus outline was visible. The homepage preview links include stable package anchors and WhatsApp links encode the selected name. Reduced-motion browser emulation was used for these layout checks. A conservative CSS calculation gives at least 5.52:1 for white hero copy over a pure-white image pixel under the weakest `.65` navy overlay; the opaque draft notice's mist/navy contrast is 9.78:1. Actual photos, other browsers, physical devices, assistive technologies and real-image crop/contrast were not tested. Automated checks do not establish complete WCAG conformance.

The homepage preview anchor settled at 104px below the viewport top, clearing the 88px fixed header. Screenshots are ignored local QA artifacts in `tmp/phase04/screenshots/`: `packages-desktop-full.png`, `packages-mobile-full.png`, `discover-scuba-desktop.png`, `reef-explorer-desktop.png`, `ultimate-ocean-desktop.png`, `expanded-details-desktop.png`, `expanded-details-mobile.png`, `dual-pricing-desktop.png`, `homepage-previews-desktop.png`. The full-page images also show the missing-media fallback.

## Node 24 verification

Runtime: Node `v24.22.1`, npm `11.20.0`. Final commands: `npm run lint` exit 0, no warnings; `npm run typecheck` exit 0; `npm test` exit 0, 28/28 tests; `npm run build` exit 0, all static routes generated; `npm audit` exit 0, zero vulnerabilities. `npm run check:launch` exit 1 as expected (64 blockers). `npm run build:release` exit 1 as expected without required Vercel signals. No dependencies were added.

## Remaining work

Obtain verified client offerings, photography rights, real package details and pricing policy. Approve current content/media revisions in a clean release input, then repeat browser and contrast testing with final assets. The original proposal remains unavailable. Safari, Firefox, real devices, screen readers and hosted deployment were not tested. Recommended checkpoint after visual acceptance: `feat: build dive packages and package enquiry experience`. Stop after Phase 04.

## Phase 04B correction — disclosure control

After the combined Phase 04/04B checkpoint `dc3641b`, the missing plus/minus disclosure indicator was corrected with CSS on the existing native `details`/`summary`. The summary now displays “View package details” with a right-aligned plus when closed, and “Hide package details” with a minus when open. The pseudo-element is decorative; no JavaScript or dependency was added. The 48px minimum target, keyboard semantics and focus styling remain.

Node 24.22.1 baseline and correction checks: lint 0, typecheck 0, tests 29 passed/0 failed, QA build 0. Chrome headless at 390px and 1440px confirmed both labels and symbols, Enter-key expansion and retained focus. Ignored screenshots: `tmp/phase04b/package-collapsed-390.png`, `package-expanded-390.png`, `package-collapsed-1440.png`, `package-expanded-1440.png`. This correction remains uncommitted for separate review within the authorized combined Phase 05 working tree; no package prices, photographs or WhatsApp behavior changed.
