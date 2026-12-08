# Phase 03 — Cinematic homepage implementation and QA

Date: 2026-12-08 (Asia/Colombo). Outcome: **CONDITIONAL PASS** for development review, not public launch.

## Scope, baseline and implementation

The entry working tree was clean at `9703a85` (`feat: add HeroBackground and HeroMedia components for enhanced hero section media handling`). Phase 02B was therefore committed before Phase 03 edits. No pre-existing uncommitted work was overwritten. No commit, push, deployment or Phase 04 work was performed. The original proposal is absent; this implementation follows recorded project scope and the explicit Phase 03 brief, without claiming a new proposal review.

The homepage now composes eight sections:

| Section | Implemented behavior |
| --- | --- |
| Hero | Left-aligned approved temporary copy; package/WhatsApp CTAs; near-full viewport with content-driven short-screen expansion; smooth localized scrim; gradient-protected navigation; compact 48px pause/play control; visible draft notice with correct whitespace |
| Introduction | Portrait image frame and asymmetric editorial text, with About & Safety link; no invented trust claims |
| Experiences | Two clearly identified illustrative categories in staggered unequal columns; typed package fields and encoded package enquiries; links remain on /dive-packages |
| Explorer | Dark split composition and abstract ocean placeholder; no fabricated geography, map provider or map implementation |
| Gallery | Five configurable asymmetric photo slots, stable aspect ratios, responsive image support and /gallery link |
| Customer stories | Structural preview only; no names, endorsements, ratings or portraits invented; public section absent when no approved reviews exist |
| FAQ | Six exact user-provided draft answers; native details/summary, keyboard interaction and final WhatsApp link |
| Final enquiry | Large editorial heading on navy, centralized WhatsApp link; optional approved photo supported without another video |

Accepted navigation, footer, emblem/wordmark, local fonts/licences and responsive video selection remain. The browser icon reuses the approval-bound logo derivative, with an empty inline fallback if missing; this fixes the implicit /favicon.ico 404 found during QA. Footer and Contact display `+94 72 653 4934`; functional telephone/WhatsApp values remain normalized. There are still ten application routes. Interior pages were not built out.

## Component and content architecture

```text
src/app/page.tsx                     # composition and draft metadata
src/components/home/
  hero-background.tsx                # existing server media availability check
  hero-media.tsx                     # existing responsive playback, compact icon control
  home-hero.tsx
  home-introduction.tsx
  featured-dive-experiences.tsx
  dive-site-preview.tsx
  gallery-preview.tsx
  customer-reviews.tsx
  home-faq.tsx
  home-enquiry.tsx
  editorial-media.tsx                # catalog photo / preview placeholder
  review-reader.tsx                   # manual navigation for multiple approved reviews
src/content/
  homepage.mts                       # typed copy, selections and draft FAQ records
  homepage-drafts.mts                # isolated illustrative categories
  homepage-validation.mts            # required catalog relationships
  pages.mts                          # root metadata and homepage approval payload
  records.mts                        # existing domain catalog, now includes six draft FAQs
public/media/{home,packages,dive-sites,gallery/photos,reviews}/
private/media-source/hero/background.mp4  # ignored source master
```

Static content stays server-rendered. Only the existing header/video and the conditional multiple-review reader need client interactivity. The FAQ requires no client component. No CMS, state library, animation package, map, lightbox or additional dependency was introduced. Package manifests and lockfile are unchanged.

## Media inventory and relocation

All active media and both logo files are byte-unchanged against HEAD (`git diff --exit-code -- <six active/brand paths>` returned 0). The dimensions/encodings below are the previously inspected Phase 02B inventory, retained because those bytes are unchanged; file sizes were rechecked in this phase.

| Asset | Bytes | Dimensions / format |
| --- | ---: | --- |
| public/brand/logo.png | 2,519,658 | 1254 x 1254, original transparent PNG |
| public/brand/logo.webp | 188,252 | 384 x 384, transparent lossless WebP |
| public/media/hero/background-desktop.mp4 | 1,718,946 | 1600 x 814, H.264, 24fps, 7.833s, no audio |
| public/media/hero/background-mobile.mp4 | 656,560 | 486 x 860, H.264, 24fps, 7.833s, no audio |
| public/media/hero/background-poster.webp | 57,144 | 1440 x 732 WebP |
| public/media/hero/background-poster-mobile.webp | 25,942 | 486 x 860 WebP |
| private/media-source/hero/background.mp4 | 5,598,316 | 1920 x 1080 H.264 source with audio, unchanged |

Before moving the unused original, a source search found no application/configuration/content reference. The destination was resolved inside the workspace and checked for absence; the move used native PowerShell without overwriting another file. SHA-256 before and after:

```text
6760F733D531A2E58BD4EE710EA282DB22F9607F441586E0B47DB5D0FD417082
```

The move is explicitly authorized by the brief. `/private/` is excluded in both .gitignore and .vercelignore. The old and private URL paths both return 404. The video was already present in commit `559552a`; moving it does not remove historical copies. No history rewrite was attempted. Git shows deletion of the former tracked public path because the preserved private destination is intentionally ignored.

Missing: introduction photo, both package photos, explorer photo, gallery-01 through gallery-05, optional enquiry photo and genuine review portraits. No replacement photos were downloaded, generated or hotlinked. Lightweight CSS ocean compositions are visibly labelled as illustrative placeholders and request no missing image URLs. No fake binary .webp files were created. Empty reserved directories retain .gitkeep; reviews/.gitkeep was added.

Replacement paths and recommended dimensions are in CONTENT_GUIDE.md and config/media.mts. Add real photographs to the gallery catalog, truthful alt text and approvals, then select their slugs; copying a file alone does not make it publishable. Below-fold actual photos use next/image, responsive sizes and lazy loading; critical hero posters remain eager.

## Content and release safeguards

Root page SHA-256 now covers the homepage section copy and ordered selections through its `homepage` payload. Featured package/photo/FAQ references must resolve to the existing catalog. Catalog approvals independently protect written fields and media bytes. Demo records are rejected even if someone assigns a fresh approval fingerprint. Missing homepage configuration, missing selections and blank copy block release. No current record or asset was automatically approved.

FAQ answers remain draft. Review fields support unique slug, display attribution, quote, optional source/name/URL/date/rating/portrait and the existing approval fingerprint. Ratings require sourced data; unsafe URLs and missing portrait relationships are rejected. Reviews are optional for public release. With multiple approved reviews, manual previous/next buttons and a polite live region are available; with one, no carousel controls; with none, the public section is omitted. The current real-data preview has no testimonials, so browser testing exercised the honest empty state, not a populated customer carousel.

Actual safeguard executions (Node 24):

| Check | Exit | Result |
| --- | ---: | --- |
| scripts/check-launch.mts | 1 | Expected rejection: draft site assets/pages/FAQs, missing real packages/photos/sites and retained unregistered source PNG |
| scripts/build.mts release, production signals without authorization | 1 | Expected rejection: TANGO_RELEASE_COMMIT required |
| scripts/build.mts release, matching synthetic revision signals | 1 | Expected rejection by content/media checks before Next build; no actual revision authorized or deployed |

Regression fixtures also prove a fully approved catalog can pass, edited homepage copy invalidates approval, missing photo/FAQ selections fail, demonstrations cannot be approved into release, and review sources/portraits/ratings are validated. Existing exact-commit authorization, gallery/site-asset SHA checks and WhatsApp tests remain passing.

Noindex metadata and X-Robots-Tag remain active on all ten routes, with no production canonical and an empty draft sitemap. Private proposal, docs, .env, AGENTS and source-video URLs return 404. Noindex is not access control. The source PNG still requires exclusion from actual production inputs; do not bypass the inventory validator. Hosted deployment inputs and access protection were not tested or changed.

## Accessibility, contrast and browser verification

Tested with installed desktop Chrome 158.0.8127.108 via existing Playwright, against the optimized local QA build. No browser dependency was added. All nine widths (320, 375, 390, 430, 768, 1024, 1280, 1440, 1920) used a 900px height. Extra reflow cases: 320x568, 390x667, 768x500, 1024x480, 1440x500, 640x450 and 320x225. These are viewport equivalents, not a claim of testing real browser zoom or mobile hardware.

Observed results:

- No horizontal overflow at all widths or short/reflow cases; no missing image requests or collapsed image frames.
- One meaningful H1 and ordered H2/H3 hierarchy; skip link reaches main.
- Desktop navigation stays in one row. Header stays 88px before/after scrolling and becomes solid navy. Interior header stays solid.
- Mobile menu opens as a native modal, locks body scroll, contains forward/reverse Tab focus, closes with Escape or destination selection, and restores focus. Active destination remains correct.
- Native FAQ opens with Enter and closes with Space; focus outline is solid and answers wrap without clipping.
- Hero, package, explorer, gallery and WhatsApp destinations are correct; WhatsApp messages decode to nonempty enquiry copy and package messages preserve the category name.
- One responsive video URL per page: mobile below 768px, desktop at/above it. Reduced-motion initial load attaches no video; changing preference pauses and shows poster. Pause/resume works. Simulated autoplay denial preserves a loaded poster and accessible Play control.
- No unexpected external requests, cookies, JavaScript page errors or console errors in the tested flows. No tracking, embedded widgets or external fonts were added.
- Local observed CLS was 0 at all nine widths. This is an observation from these runs, not a field performance guarantee.

Contrast checks used two complementary methods:

1. Browser rendering replaced imagery with pure white while retaining the actual scrims. Text was hidden and its original foreground colour compared against pixels under its rendered text rectangles at all nine widths. Hero heading, location, support copy, draft notice, CTA labels, navigation and wordmark all exceeded 4.5:1; the lowest measured text ratio was 8.94:1.
2. Both videos were sought at 188 frame-center timestamps each, based on the existing 24fps/188-frame inventory, spanning the full 7.833s including approximately six seconds. Each decoded canvas sample was scanned at native resolution for per-channel maxima. Both posters were similarly scanned. An intentionally conservative 70% navy safeguard gives minimum hero text 6.66:1 for both video samples and the mobile poster; desktop poster 6.68:1. This is frame-center sampling, not a proof that browser seeking delivered every distinct encoded frame. Bright-frame screenshot: bright-frame-1440.png.

Analytical white-background ratios: navigation text 8.32:1 with minimum .76 navy; cyan navigation focus 4.74:1; mist menu border 4.60:1; draft notice mist/navy 9.78:1; primary CTA navy/cyan 10.07:1; pause icon white/navy 17.68:1. The 48px playback control has a navy-backed focus halo. Current content geometry was checked in the white-background test; future copy, crops or layout changes require rechecking.

These sampled and analytical checks do not establish complete WCAG conformance. Not tested: Safari/WebKit, Firefox, physical iOS/Android devices, NVDA/JAWS/VoiceOver/TalkBack, high-contrast/forced-colour mode, actual browser zoom UI, hosted networks or real review content. Final media and assistive-technology review remain pending.

## Technical verification

Runtime: Node v24.22.1, npm 11.20.0, selected by prepending the existing runtime bin directory to this process PATH. Machine-wide runtime and VS Code settings were not changed. Normal terminal setup remains documented in README.md.

| Command | Exit | Actual result |
| --- | ---: | --- |
| npm run lint | 0 | No ESLint errors or warnings |
| npm run typecheck | 0 | Route type generation and strict TypeScript passed |
| npm test | 0 | 23 passed, 0 failed, 0 skipped; includes all five existing WhatsApp tests |
| npm run build | 0 | Optimized static QA build, all ten application routes plus framework/metadata routes |
| npm audit | 0 | 0 vulnerabilities |
| git diff --check | 0 | No whitespace errors; Git emits existing Windows LF-to-CRLF normalization notices |

All ten routes returned HTTP 200: /, /dive-packages, /explore-dive-sites, /gallery, /about-safety, /contact, /privacy-policy, /terms-and-conditions, /cookie-policy, /refund-policy. Logs, exit-code JSON and browser evidence are in ignored tmp/phase03/. No Lighthouse score was generated. The final local desktop run measured LCP 244ms, DOMContentLoaded 21.1ms and resource transfer 2,223,427 bytes; CLS was 0 in the viewport runs. These unthrottled localhost measurements include the responsive video and browser icon and are not hosted/network performance guarantees. Timing evidence is recorded in supplemental.json.

## Files created, modified and relocated

Created: docs/PHASE_03_QA.md; public/media/reviews/.gitkeep; src/content/homepage.mts, homepage-drafts.mts, homepage-validation.mts; src/components/home/home-hero.tsx, home-introduction.tsx, featured-dive-experiences.tsx, dive-site-preview.tsx, gallery-preview.tsx, customer-reviews.tsx, home-faq.tsx, home-enquiry.tsx, editorial-media.tsx, review-reader.tsx. Ignored QA scripts/results/screenshots were also created.

Modified: .gitignore, .vercelignore, AGENTS.md, README.md, docs/ARCHITECTURE.md, CONTENT_GUIDE.md, DESIGN_SYSTEM.md, PROJECT_SPEC.md, LAUNCH_CHECKLIST.md; src/app/page.tsx, layout.tsx, globals.css and contact/page.tsx; src/components/home/hero-media.tsx; src/components/layout/site-footer.tsx; src/config/business.mts, media.mts; src/content/pages.mts, records.mts, launch-readiness.mts; src/types/content.ts; tests/content-approval.test.mts.

Relocated: public/media/hero/background.mp4 to ignored private/media-source/hero/background.mp4. No media bytes were deleted or recompressed. No other files were deleted. No dependency changes.

## Screenshots and evidence

All paths are relative to the project and Git/Vercel-ignored:

| Requested view | Path |
| --- | --- |
| Desktop hero, 1440px | tmp/phase03/after-1440.png |
| Full desktop homepage | tmp/phase03/full-1440.png |
| Mobile hero, 390px | tmp/phase03/after-390.png |
| Full mobile homepage | tmp/phase03/full-390.png |
| Featured experiences | tmp/phase03/featured-experiences.png |
| Dive-site preview | tmp/phase03/dive-site-preview.png |
| Gallery preview | tmp/phase03/gallery-preview.png |
| Customer review preview | tmp/phase03/customer-reviews.png |
| Expanded FAQ | tmp/phase03/faq-expanded.png |
| Final enquiry | tmp/phase03/final-enquiry.png |
| Bright video frame | tmp/phase03/bright-frame-1440.png |

Additional evidence: after-{width}.png for every requested width, menu-390.png, footer-1440.png, footer-390.png, home-1440-scrolled.png, contact-1440.png; browser.json, supplemental.json, white-background-contrast.json, frame-contrast.json, frame-summary.json, release-checks.json and relocation.json. The QA scripts are retained alongside their output for local reruns.

## Decisions, blockers and checkpoint

Routine decisions within the approved scope: CSS ocean placeholders instead of downloaded photography; native FAQ disclosures; no additional scroll indicator or animation dependency; staggered package/gallery compositions; optional navy enquiry fallback; homepage copy approval through the existing root-page fingerprint; source URL required for an optional rating; package information links remain on the existing package route. No out-of-scope feature or publication permission was assumed.

Remaining blockers: final visual acceptance, real photographs and verified package/site content, all required written content/media approvals, legal review, actual deployment-input exclusions/access protection, missing original proposal for any fresh comparison, and cross-browser/assistive-technology checks. Genuine reviews are optional and are not a launch requirement. Final photographs will materially affect the visual result and must be re-tested. Phase 04 and complete interior pages remain deferred.

Recommended checkpoint after explicit approval: `feat: build cinematic Tango Divers homepage`. Review all diffs before staging. The source-video removal is intentional only because its identical private copy was verified. Do not force-add private source files or QA evidence.

```powershell
git status --short
git diff --check
git diff --stat
git diff -- .gitignore .vercelignore AGENTS.md README.md docs src tests
git add -- .gitignore .vercelignore AGENTS.md README.md docs/ARCHITECTURE.md docs/CONTENT_GUIDE.md docs/DESIGN_SYSTEM.md docs/PROJECT_SPEC.md docs/LAUNCH_CHECKLIST.md docs/PHASE_03_QA.md
git add -- src/app/page.tsx src/app/layout.tsx src/app/globals.css src/app/contact/page.tsx src/components/home src/components/layout/site-footer.tsx src/config/business.mts src/config/media.mts src/content/pages.mts src/content/records.mts src/content/launch-readiness.mts src/content/homepage.mts src/content/homepage-drafts.mts src/content/homepage-validation.mts src/types/content.ts tests/content-approval.test.mts public/media/reviews/.gitkeep
git add -u -- public/media/hero/background.mp4
git diff --cached --check
git diff --cached --stat
git diff --cached
git status --short
```

No staging or commit was performed. Re-run the Node 24 checks if review changes staged code. Stop after Phase 03.

**CONDITIONAL PASS** — implementation and local checks pass; publication and the listed manual reviews remain pending.
