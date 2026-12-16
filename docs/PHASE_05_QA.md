# Phase 05 — Interactive dive-site explorer QA

## Baseline and scope

Work began from clean commit `dc3641b` after the developer confirmed that Phase 04 and Phase 04B share that checkpoint. The Phase 04B native package disclosure correction was completed first in the same uncommitted tree and is recorded separately in `PHASE_04_QA.md`. Node 24.22.1 baseline lint/typecheck passed and 28 baseline tests passed. No original proposal PDF exists in the local repository; this phase follows `PROJECT_SPEC.md` and the approved Phase 05 brief without claiming independent PDF review.

## Implementation

`/explore-dive-sites` now has a static-image-capable hero, a dominant light coastal schematic, six numbered location controls, an accessible location list, selected-site details, a manual photo-slot slider, native fullscreen gallery dialog and a closing WhatsApp enquiry. Desktop puts map/list left and details right at roughly 58/42. Mobile stacks map, list and details. A voluntary jump link reaches selected details without automatic scroll or focus changes. Query links such as `?site=coral-garden#explorer` select a valid record; unknown values fall back to the first site. Map zoom, pan, reset and fit work through keyboard-accessible buttons; wheel/touch gestures are not captured. A server-rendered `noscript` list preserves all six descriptions without JavaScript.

All six records in `src/content/dive-sites.mts` are **fictional demonstrations**, with user-specified illustrative name/depth/difficulty values. They have stable IDs/slugs, `coordinateStatus: "unverified"`, no latitude or longitude, and visual percentage positions only. The shape of the coast is a local abstract schematic, not measured geographical data or navigational guidance. Package special-location entries now reference matching draft site slugs; this does not confirm a real package-to-site relationship. Homepage dive-site preview links to the validated selection parameter. Site-specific WhatsApp text is available only for approved sites with verified coordinates. Demonstrations use the existing general enquiry URL and say why.

The photo slider and dialog show clearly labelled structural placeholders for missing files; this verifies interaction without pretending photographs are genuine. The video element is created only after a user requests playback and only when both video and poster exist. No site video is currently present, so actual playback, captions and stop-on-selection behaviour remain untested. No external map tiles, geolocation, analytics, cookies or paid services were introduced.

## Provider evaluation and privacy

[Leaflet 1.9.4](https://leafletjs.com/reference) supports keyboard map controls and disabling wheel zoom. [React Leaflet 5](https://github.com/PaulLeCam/react-leaflet/releases) requires React 19 and could work with the installed React 19.3.0, but adds a wrapper and a Leaflet dependency before a provider has been selected. Neither package was installed. The provider-independent local schematic is functional now; a client-only live adapter can be added after selection and approval.

The [OpenStreetMap Foundation tile policy](https://operations.osmfoundation.org/policies/tiles/) allows conditional use of its volunteer tile service but requires attribution, correct URL, browser referrer and cache compliance, prohibits bulk downloads, provides no SLA, and warns that commercial access can be withdrawn. It is not an unrestricted commercial production service. No OSM tiles were requested. The policy links to OSMF privacy terms; a live provider would receive visitor IP, request metadata and referrer, and its storage/retention practices must be reviewed. Provider cost, subscription, API-key limits, production capacity and any consent obligation remain undecided. `mapProvider` is `pending`; release validation fails closed. A click-to-load live map is a future option after provider and privacy decisions, not a legal-compliance claim.

## Media inventory and replacement

The site hero and all six location folders are reserved but contain **no site image, video, poster or caption file**. Each empty folder uses `.gitkeep`; the now-populated parent marker was removed. No existing user media bytes were changed. The centralized paths are:

- `public/media/dive-sites/hero/dive-sites-hero.webp` — suggested 1920 × 1080 WebP, under 350 KB where practical.
- For each slug `shallow-coral-reef`, `rocky-reef`, `deep-ocean-site`, `turtle-reef`, `coral-garden`, `ocean-pinnacle`: `public/media/dive-sites/<slug>/cover.webp`, `photo-01.webp`, `photo-02.webp`, `photo-03.webp`, `dive-video.mp4`, `video-poster.webp`, `captions.vtt`.
- Suggested covers/gallery: 1200 × 900 WebP; video: 1280 × 720 H.264 MP4 under 8 MB where practical; poster: 1280 × 720 WebP. These are recommendations for reviewed derivatives, not instructions to alter originals.

Draft gallery records register every path for the public inventory. Replace descriptions and alt text with factual approved copy, obtain media rights, verify captions, then fingerprint and approve each gallery record. Video, poster and caption bytes all affect the video record fingerprint. Site copy/coordinates/media selection affect the site fingerprint. Page copy affects the route fingerprint. No draft was automatically approved.

## Browser verification

Chrome headless with existing local Playwright, a Next QA build and reduced-motion emulation tested 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px. The explorer returned 200 with one H1, no horizontal overflow, no JavaScript errors, no unexpected third-party requests and no cookies at every width. Desktop map and details shared a row at 768px and wider; mobile stacked them. All ten application routes returned 200. All six markers changed the heading and synchronized `aria-pressed` with the list; list selection changed the same detail panel. On mobile, every marker was clickable after control repositioning. Zoom/pan changed the map transform; reset restored scale 1 and zero pan; fit set scale 1.1. The voluntary detail link settled 104px below the viewport top, clear of the 88px fixed header. Valid direct link selected Coral Garden; invalid selection fell back to Shallow Coral Reef. Native fullscreen dialog opened modally, Escape dismissed it and focus returned to its opener. The slider advanced manually. With JavaScript disabled, six fallback articles remained visible. Mobile navigation opened and dismissed with Escape. Preview metadata remained `noindex, nofollow`.

Supplemental Chrome QA confirmed back-to-top appeared after scrolling and returned to scroll position 0, the existing package price still read `$65 USD / person`, the Phase 04B summary still read “View package details”, and the homepage retained its video element and single motion switch. These checks were made with reduced-motion emulation; actual media download/playback was not claimed.

Ignored screenshots in `tmp/phase05/screenshots/`: `explorer-desktop-full.png`, `explorer-mobile-full.png`, `map-schematic-fallback.png`, `location-shallow-coral-reef.png`, `location-rocky-reef.png`, `location-deep-ocean-site.png`, `location-turtle-reef.png`, `location-coral-garden.png`, `location-ocean-pinnacle.png`, `photo-slider.png`, `fullscreen-gallery.png`. The schematic screenshot is the provider-failure/pending fallback. No live tile failure could be simulated because no tile provider is configured. No real imagery, video, Safari, Firefox, physical devices or assistive technology were tested. Chrome automation and CSS review do not establish full WCAG conformance.

## Technical verification

Node `v24.22.1`, npm `11.20.0`: lint exit 0; typecheck exit 0; tests exit 0, 37 passed/0 failed; QA build exit 0, all ten routes static; audit exit 0, zero vulnerabilities. Working-copy `check:launch` exited 1 as expected with 144 blockers, including provider approval, six demonstration sites, unverified coordinates and outstanding earlier content/media approvals. Unauthorized `build:release` exited 1 because required Vercel production signals were absent. No dependency was added.

## Remaining blockers and decisions

The live geographical map, real coordinates, provider terms/privacy decision, actual media playback and final content approvals remain blocked. The original proposal is unavailable locally. The chosen local schematic and percentage marker positions are explicitly non-geographical; no external provider was installed or contacted. The optional photo-slot placeholders allow gallery interaction QA but are not publication assets. Confirm real sites, exact coordinates, content and rights, then review a production tile provider and implement its live adapter before release. Do not stage, commit, push or deploy. Recommended checkpoint after visual and technical acceptance: `feat: build interactive dive site explorer`. Stop after Phase 05.

## Proposed staging commands for developer review only

Run after inspecting the diff and excluding ignored QA artifacts; these commands were **not** executed:

```powershell
git diff --check
git status --short
git add -- AGENTS.md README.md docs/ARCHITECTURE.md docs/CONTENT_GUIDE.md docs/DESIGN_SYSTEM.md docs/LAUNCH_CHECKLIST.md docs/PHASE_04_QA.md docs/PHASE_05_QA.md docs/PROJECT_SPEC.md
git add -- public/media/dive-sites src/app/explore-dive-sites/page.tsx src/app/globals.css src/components/dive-site-explorer src/components/home/dive-site-preview.tsx src/components/packages/packages-page.tsx src/config/media.mts src/config/map-provider.mts
git add -- src/content/dive-sites.mts src/content/homepage-validation.mts src/content/homepage.mts src/content/launch-readiness.mts src/content/packages.mts src/content/pages.mts src/content/records.mts src/lib/dive-site-selection.mts src/lib/whatsapp.mts src/types/content.ts tests/content-approval.test.mts tests/dive-sites.test.mts tests/packages.test.mts tests/whatsapp.test.mts
git diff --cached --check
git diff --cached --stat
```

## Phase 05A — fullscreen gallery refinement (2026-12-11)

This targeted follow-up changes only the dive-site gallery dialog markup/behaviour and its gallery-specific CSS. The native `showModal()` dialog now fills the viewport with a translucent near-black navy surface. The media slot is centered and its images use `object-fit: contain`; the existing structural placeholder follows the same layout. Circular 48px SVG controls replace the text buttons. Close stays at the top-right with safe-area insets; Previous and Next sit beside the media on desktop and at its edges on mobile. The Inter caption below the media announces location and position through a polite live region. The inline slider, site records, map, enquiries and publication checks were not changed for 05A.

Opening saves the prior body overflow and page scroll position. Closing by button or Escape restores overflow, focus to the fullscreen trigger and scroll position. Native modal focus containment and background interaction prevention remain in place. The global reduced-motion CSS suppresses the new button transition when requested.

**Actual verification:** Node v24.22.1: `npm run lint` exit 0; `npm run typecheck` exit 0; `npm test` exit 0 (37 passed, 0 failed); `npm run build` exit 0 (14 static pages generated, including all ten application routes). `git diff --check` exit 0. Headless Chrome with local Playwright verified 320, 375, 390, 430, 768, 1024, 1440 and 1920px, plus 740×360 mobile landscape and 1280×520 short desktop. At each size, the dialog occupied the viewport, the caption remained inside it, there was no horizontal overflow or page error, arrow keys updated the 2/4 → 3/4 → 2/4 counter, Escape closed the modal, and focus returned to the opener. Body overflow was hidden while open and restored afterward. Supplemental checks at 1440×900, 390×844 and 740×360 measured identical scroll positions before and after dismissal. Temporary in-browser SVG images with portrait, landscape and square intrinsic dimensions confirmed `object-fit: contain` and bounded media frames; these were never saved as site media. A keyboard focus screenshot shows the turquoise focus ring. Real dive-site photographs, their specific crops/contrast, physical mobile devices, Safari, Firefox and assistive technology were not tested.

**Screenshots (ignored QA artifacts):** `tmp/phase05a/screenshots/before-fullscreen-gallery.png` (copied from the earlier Phase 05 capture where available), `desktop-1440.png`, `mobile-390.png`, `mobile-320.png`, `mobile-landscape-740x360.png`, `short-desktop-1280x520.png`, and `keyboard-focus.png` in that same directory. Detailed viewport measurements are in `tmp/phase05a/browser-results.json`. No files were staged, committed, pushed or deployed. This refinement does not begin live map integration or Phase 06.

## Phase 05B continuation

The map-provider-pending and schematic-only statements above record the historical Phase 05 state. The separately authorized Phase 05B implementation uses a locally hosted OSM vector map and retains this schematic as a failure fallback. See `PHASE_05B_QA.md` and `MAP_DATA.md` for the current map architecture, licensing review, tests and release blockers.
