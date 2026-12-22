# Phase 06A — Editorial Gallery QA

Development review date: 16 December 2026 (Asia/Colombo). Starting checkpoint: `9406566` (`feat: build interactive dive site explorer with local geographical map`); the working tree was clean before Phase 06A. This report covers a local development implementation, not publication approval.

The first sections below record the initial placeholder-only QA. The **Stock photograph refinement** section near the end records the current media and verification state after the subsequently authorized update.

## Implementation and scope

`/gallery` now has a compact static hero, a short editorial introduction, seven button filters, a mixed-size CSS grid, 12 initially visible slots, six-item load more and a final general WhatsApp enquiry. The 15 photo and three video collection records are illustrative drafts; two separate hero photo records are also drafts. There are no supplied gallery photo, video, poster, caption or hero files. Labelled CSS fallbacks make that absence clear and avoid broken media requests. No existing source media bytes were modified. The original proposal PDF was available privately in the local workspace and reviewed for scope; it is ignored and excluded from deployment, and no proposal text or media was copied into the website.

The existing Phase 05A native dialog has been extracted to `src/components/gallery/fullscreen-media-viewer.tsx` for both the dive-site explorer and the main gallery. It retains dark viewport coverage, contained media, circular controls, arrow/Escape operation, focus restoration and scroll locking. The main gallery navigates only the currently filtered and loaded items. Missing video slots show neither a video request nor a playback control. Available video sources mount only when selected in the viewer, with `preload="none"` and native controls; actual video playback and caption quality remain untested because files are absent.

The existing ocean palette, Manrope/Inter fonts, header, footer, back-to-top, homepage, package page, local map and WhatsApp utility are reused. No dependency was added or upgraded. No CMS, external media platform, tracking, storage or booking flow was introduced.

## Content and media architecture

`src/config/media.mts` owns the reserved paths. `src/content/gallery.mts` owns the ordered draft records, categories and page copy. `src/lib/gallery-collection.mts` owns deterministic filtering, visible limits and viewer wrap behaviour. `GalleryCollection` is the only new page client island. The hero, introduction and enquiry remain server rendered. The media registry is still `publicationRecords.galleryMedia`; no competing catalog was created.

| Type | Exact paths under `public/` | Present |
| --- | --- | --- |
| Hero | `media/gallery/hero/gallery-hero.webp`, `gallery-hero-mobile.webp` | No |
| Underwater photos | `media/gallery/photos/underwater/underwater-01.webp` through `underwater-04.webp` | No |
| Marine-life photos | `media/gallery/photos/marine-life/marine-life-01.webp` through `marine-life-04.webp` | No |
| Diving-experience photos | `media/gallery/photos/diving-experiences/diving-experience-01.webp` through `diving-experience-03.webp` | No |
| Dive-site photos | `media/gallery/photos/dive-sites/dive-site-01.webp`, `dive-site-02.webp` | No |
| Behind-the-scenes photos | `media/gallery/photos/behind-the-scenes/behind-the-scenes-01.webp`, `behind-the-scenes-02.webp` | No |
| Video clips | `media/gallery/videos/clips/{underwater-01,marine-life-01,diving-experience-01}.mp4` | No |
| Video posters | `media/gallery/posters/{underwater-01,marine-life-01,diving-experience-01}.webp` | No |
| Captions | `media/gallery/captions/{underwater-01,marine-life-01,diving-experience-01}.vtt` | No |

Empty leaf directories have `.gitkeep` markers; redundant parent markers in `photos/` and `videos/` were removed. Recommended source preparation: desktop hero about 1920×1080, mobile 1080×1440, landscape photos about 1600×1200, portrait about 1200×1600, featured wide about 1920×1080, posters about 1280×720. Preserve source aspect ratios and optimize after inspecting supplied originals. These are guidance, not permission to transform or approve files. Full replacement and approval steps are in `CONTENT_GUIDE.md`.

## Publication safeguards

Every collection and hero record is `demonstration: true` with draft content and media approval and pending rights. `gallery-validation.mts` checks IDs, selected slugs, categories, order, dimensions, factual alt text, posters, relationships, rights evidence, separate approval reference/fingerprint and local file presence. The separate SHA-256 media fingerprint covers source/poster/caption bytes and rights metadata; `npm run content:fingerprint -- galleryMediaBytes/<slug>` prints it once real files exist. Approve media first, then fingerprint/approve its catalog record because the catalog fingerprint also binds the media-approval metadata. The `/gallery` page fingerprint covers copy and selected slugs. A byte, rights, content or selection change invalidates applicable approval. The public inventory, exact-commit authorization, preview noindex and private-file exclusions are unchanged. The QA build can show drafts; `check:launch` intentionally fails.

## Visual, interaction and accessibility checks

Headless Chrome via local Playwright was used at widths 320, 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px, plus a 740×360 landscape viewport. All returned 200, rendered one H1 and 12 initial slots, had no document-level horizontal overflow, page errors, 4xx media responses, unexpected external requests, cookies or storage. Full-page mobile and desktop screenshots were captured. Chrome keyboard checks confirmed seven filter buttons, a three-item Videos filter, `aria-pressed`, focus retention on filter selection, 12-to-18 load more, focus on the first new tile when its button disappears, viewer first/last wrap, Escape close and opener focus restoration. The viewer stayed within the viewport in the tested landscape size. Reduced-motion emulation yielded `0s` dialog animation. All ten application routes returned 200. The existing dive-site modal retained ArrowRight caption updates and Escape focus restoration; all six existing 44px map markers remained centered in a browser geometry check.

The pending placeholders have visible titles and focus styling. No genuine photographs were present for actual portrait/landscape/square crop, alt or contrast assessment, and no playable gallery video was available for playback, captions, stop-on-close or resource-release verification. Native dialog focus containment was observed in Chrome through `showModal` behaviour; assistive-technology announcements were not tested. Firefox, Safari, physical touch devices and 200% browser zoom were not tested. Chrome mobile viewports and reduced-motion emulation are approximations, not physical-device tests. No Lighthouse score was measured. Static screenshots do not prove animation smoothness. An optional Playwright QA recording could not be captured because its separate ffmpeg browser helper is not installed; it was not installed for this phase.

## Verification results

Runtime: Node.js `v24.22.1`, npm `11.20.0` via `npm.cmd` in PowerShell. A first plain `npm` attempt was blocked by the machine's PowerShell script execution policy; retrying with `npm.cmd` succeeded.

| Command | Exit | Actual result |
| --- | ---: | --- |
| `npm.cmd run lint` | 0 | ESLint completed without diagnostics. |
| `npm.cmd run typecheck` | 0 | Next route types generated; TypeScript completed. |
| `npm.cmd test` | 0 | 45 tests passed, 0 failed. |
| `npm.cmd run build` | 0 | Next.js 16.4.6 QA build; 14 static outputs including all ten application routes. |
| `npm.cmd audit --audit-level=low` | 0 | 0 vulnerabilities. |
| `npm.cmd run check:launch` | 1 | Expected draft, missing file, rights, map approval, source-PNG inventory and other pre-existing publication blockers. |
| `npm.cmd run build:release` without Vercel signals | 1 | Correctly rejected missing production signals. |
| `npm.cmd run build:vercel` with production signals but no `TANGO_RELEASE_COMMIT` | 1 | Correctly rejected missing exact-commit authorization. |
| `git diff --check` | 0 | No whitespace errors; Git printed line-ending conversion warnings on some Windows working files. |

Focused Node tests cover record counts/IDs, category and video filtering, multi-category and empty collections, pagination, viewer index wrapping, changed content/media fingerprints, missing files, invalid metadata and draft rights. The broader suite continues to cover release authorization, map approval and existing WhatsApp URLs.

## Screenshot artifacts

All paths below are ignored QA output under `tmp/phase06a/screenshots/`:

| Review | File |
| --- | --- |
| Full desktop, compact hero, gallery before/after loading | `desktop-full-1440.png`, `desktop-hero.png`, `desktop-grid-before.png`, `desktop-grid-after.png` |
| Hover, keyboard focus, Videos filter | `desktop-hover.png`, `desktop-focus.png`, `videos-filter.png` |
| Photo and missing-video viewer | `desktop-fullscreen-photo-placeholder.png`, `desktop-fullscreen-video-placeholder.png` |
| Tablet and mobile | `tablet-768.png`, `mobile-full-390.png`, `mobile-grid-320.png`, `mobile-viewer-390.png`, `mobile-landscape-viewer.png` |
| Reduced motion and prior-feature regression | `reduced-motion-viewer.png`, `dive-site-viewer-regression.png`, `map-marker-regression.png`, `map-marker-alignment.png` |

## Files and decisions

Created: `src/content/gallery.mts`, `src/content/gallery-validation.mts`, `src/lib/gallery-collection.mts`, `src/components/gallery/gallery-collection.tsx`, `src/components/gallery/fullscreen-media-viewer.tsx`, `tests/gallery.test.mts`, this report and seven new empty leaf-directory markers. Modified: `AGENTS.md`, `README.md`, `docs/ARCHITECTURE.md`, `CONTENT_GUIDE.md`, `DESIGN_SYSTEM.md`, `PROJECT_SPEC.md`, `LAUNCH_CHECKLIST.md`, `src/app/gallery/page.tsx`, `src/app/globals.css`, `src/components/dive-site-explorer/site-explorer.tsx`, `src/config/media.mts`, `src/content/launch-readiness.mts`, `pages.mts`, `records.mts`, `src/types/content.ts`, `scripts/content-fingerprint.mts`, `tests/content-approval.test.mts`. Deleted: the two redundant parent `.gitkeep` files. No dependency, asset bytes or private files were changed.

Implementation choices made within the approved brief: the gallery uses one column below 600px to retain large touch targets, a server-side media-presence check for the static build, CSS placeholder compositions instead of fabricated photos, and the existing native dialog as a shared viewer. The local proposal was read only; its confidential PDF remains untracked/ignored. No paid service was added.

## Outstanding blockers and next checkpoint

Supply original, rights-cleared imagery and videos; verify factual copy, alt text, actual media dimensions/crops, captions and person permissions; obtain separate written rights/media/content approvals; complete all existing map/site/package/legal launch requirements; then retest with real media and a reviewed production input set. Current sample records cannot be published. Cross-browser, physical-device and assistive-technology testing remains open. A later visual review can approve the development checkpoint `feat: build editorial photo and video gallery experience`; no files were staged, committed, pushed or deployed in this phase. Do not begin Phase 06B without instruction.

For a later, explicitly approved checkpoint, review `git status --short --untracked-files=all` and `git diff --check`, then stage only the reviewed paths:

```sh
git add -- AGENTS.md README.md docs/ARCHITECTURE.md docs/CONTENT_GUIDE.md docs/DESIGN_SYSTEM.md docs/LAUNCH_CHECKLIST.md docs/PROJECT_SPEC.md docs/PHASE_06A_QA.md
git add -- scripts/content-fingerprint.mts src/app/gallery/page.tsx src/app/globals.css src/components/dive-site-explorer/site-explorer.tsx src/components/gallery/fullscreen-media-viewer.tsx src/components/gallery/gallery-collection.tsx src/components/home/editorial-image.tsx src/components/home/editorial-media.tsx src/components/home/gallery-preview.tsx
git add -- src/config/media.mts src/content/gallery-validation.mts src/content/gallery.mts src/content/homepage-validation.mts src/content/homepage.mts src/content/launch-readiness.mts src/content/pages.mts src/content/records.mts src/lib/gallery-collection.mts src/lib/homepage-gallery.mts src/types/content.ts tests/content-approval.test.mts tests/gallery.test.mts tests/homepage-gallery.test.mts
git add -- public/media/gallery/hero/.gitkeep public/media/gallery/photos/behind-the-scenes/.gitkeep public/media/gallery/photos/dive-sites/.gitkeep public/media/gallery/photos/diving-experiences/.gitkeep public/media/gallery/photos/marine-life/.gitkeep public/media/gallery/photos/underwater/.gitkeep public/media/gallery/videos/clips/.gitkeep
git add -- public/media/gallery/photos/.gitkeep public/media/gallery/videos/.gitkeep
git diff --cached --check
git diff --cached --name-only
```

The final `git add --` line stages deletion of the two redundant tracked parent markers. Do not stage `tmp/`, the confidential proposal, private source media or build output.

## Stock photograph refinement — 16 December 2026

The client could not arrange original underwater photography because of current weather conditions. The user authorized temporary commercially licensed stock photographs. Sixteen free-photo source pages on Unsplash were individually checked for the Unsplash License; fifteen unique collection photographs and one underwater hero photograph were downloaded through Unsplash's image CDN for local optimization. The hero source produced separate desktop and mobile crops, giving **17 local WebP files**. The source pages, creator names, CDN rendition filenames, licence, date, restrictions, local paths and exact individual file sizes are in `docs/GALLERY_MEDIA_SOURCES.md`. The 15 collection files total **4,798,358 B**; two hero crops total **900,114 B**; all 17 total **5,698,472 B**. Individual files range from **52,720 B to 784,084 B**. No client media, existing homepage media, original private source video or existing map files were modified. The temporary downloaded JPEG renditions remain under ignored `tmp/phase06a/stock-sources/` and are not deployment inputs.

All stock photo records retain their stable IDs, slugs, paths and category order. Actual output dimensions, factual image descriptions and `stockProvenance` are now recorded in `src/content/gallery.mts`. The shared licence permits this commercial website use and local WebP optimization; attribution is not required but source credit is preserved in the documentation. Depicted person/property rights and possible third-party boat branding still require review. `rights.status` remains `pending`, `demonstration` remains `true`, and both content and media approvals remain `draft`. `gallery-validation.mts` rejects malformed stock provenance; content and byte fingerprints bind provenance and files. A future client-original replacement uses the same path and gallery component, with stock provenance removed after review.

The visible technical text “Development preview · photographs and videos pending publication approval.” and its dark badge were removed. The introduction now conditionally displays **“Illustrative underwater photography.”** while selected stock photo records and their local files are present. It will disappear when those records are replaced with originals and their temporary stock provenance is removed. The collection counter now says “moments” instead of “media slots.” The three video clips and three posters are still absent; all three video slots retain visible pending indicators and expose no fake play button or video request. No video duration was invented.

The actual stock photos were inspected as a contact sheet and in the rendered grid. The desktop hero uses the separate blue underwater sunbeam photo; the mobile hero uses a center crop of the same licensed source. The existing navy overlay keeps copy legible without changing layout. No stock URL loads at website runtime: the page requests local WebP files via Next.js image optimization only. The 15 images have been visually checked for their general subjects; the selection and stock disclosure avoid describing any scene as an actual Tango Divers service, site or encounter.

### Current browser results

Headless Chrome was rerun at **320, 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px**. At each width, the initial ten photo tiles loaded (`naturalWidth > 0`), with no failed image response, unexpected external request, cookie, browser storage, page error or horizontal overflow. The development notice was absent and the conditional stock disclosure appeared once. A 4px pixel-grid sample of the rendered hero background with foreground content temporarily hidden measured white heading contrast from **5.28:1 to 7.24:1** and supporting-text contrast from **7.28:1 to 11.10:1** across these widths. This sampled Chrome result is a useful safeguard, not a claim of complete WCAG conformance. Hero contrast and final crops must be rechecked if the stock or client media changes.

The final Chrome interaction run passed all ten application routes, seven category filters, 12-to-18 load more, native fullscreen viewer navigation and focus restoration, reduced-motion dialog animation (`0s`), the draft-video fallback, dive-site viewer regression and all six centered 44px map markers. Hovering an actual stock photo revealed its caption and expand control after correcting the caption opacity rule. Real gallery-video playback, caption quality, physical devices, Safari, Firefox and assistive technology remain untested. A short screen recording could not be captured because Playwright's optional ffmpeg recording helper is unavailable; no dependency was installed solely for that artifact.

Final Node.js `v24.22.1` / npm `11.20.0` results: `npm.cmd run lint` exit 0; `npm.cmd run typecheck` exit 0; `npm.cmd test` exit 0 (**46 passed, 0 failed**); `npm.cmd run build` exit 0 (Next.js 16.4.6, 14 static outputs including ten application routes); `npm.cmd audit --audit-level=low` exit 0 (**0 vulnerabilities**). `npm.cmd run check:launch` exit 1 as expected: draft content and media, pending stock usage-rights and separate publication approvals, missing video and homepage media, unapproved local map data and unverified dive-site coordinates remain blockers. An attempted production `npm.cmd run build:vercel` with production signals and no `TANGO_RELEASE_COMMIT` exited 1 with the exact-commit authorization error. None of these blockers was bypassed. The results are local QA checks, not publication approval.

Current screenshots under the ignored `tmp/phase06a/screenshots/` directory include `stock-desktop-full-1440.png`, `stock-desktop-hero.png`, `stock-desktop-grid.png`, `stock-hover.png`, `stock-fullscreen.png`, `stock-marine-filter.png`, `stock-load-more.png`, `stock-mobile-full-390.png`, `stock-mobile-hero-390.png` and `stock-mobile-viewer-390.png`. The previous placeholder screenshots remain as historical before-state artifacts. `tmp/phase06a/stock-contact-sheet.png` records the source visual review.

Changed for this refinement: 17 local WebP files; `src/types/content.ts`, `src/content/gallery.mts`, `src/content/pages.mts`, `src/content/gallery-validation.mts`, `src/app/gallery/page.tsx`, `src/app/globals.css`, `src/components/gallery/gallery-collection.tsx`, `tests/gallery.test.mts`, `AGENTS.md`, `README.md`, `docs/ARCHITECTURE.md`, `CONTENT_GUIDE.md`, `DESIGN_SYSTEM.md`, `PROJECT_SPEC.md`, `LAUNCH_CHECKLIST.md`, this report and new `docs/GALLERY_MEDIA_SOURCES.md`. Empty photo/hero directory markers were removed; video-directory markers remain. No package dependency changed. Decision made within authorization: use one additional landscape source for both hero crops rather than duplicate one of the grid photographs. The three video slots remain placeholders pending suitable source, caption and publication review.

For a later checkpoint, use the source and documentation staging lines above, add `docs/GALLERY_MEDIA_SOURCES.md`, and replace its obsolete `.gitkeep` staging line with these explicit paths after reviewing the working tree:

```sh
git add -- docs/GALLERY_MEDIA_SOURCES.md
git add -- public/media/gallery/hero/gallery-hero.webp public/media/gallery/hero/gallery-hero-mobile.webp
git add -- public/media/gallery/photos/underwater/underwater-01.webp public/media/gallery/photos/underwater/underwater-02.webp public/media/gallery/photos/underwater/underwater-03.webp public/media/gallery/photos/underwater/underwater-04.webp
git add -- public/media/gallery/photos/marine-life/marine-life-01.webp public/media/gallery/photos/marine-life/marine-life-02.webp public/media/gallery/photos/marine-life/marine-life-03.webp public/media/gallery/photos/marine-life/marine-life-04.webp
git add -- public/media/gallery/photos/diving-experiences/diving-experience-01.webp public/media/gallery/photos/diving-experiences/diving-experience-02.webp public/media/gallery/photos/diving-experiences/diving-experience-03.webp
git add -- public/media/gallery/photos/dive-sites/dive-site-01.webp public/media/gallery/photos/dive-sites/dive-site-02.webp
git add -- public/media/gallery/photos/behind-the-scenes/behind-the-scenes-01.webp public/media/gallery/photos/behind-the-scenes/behind-the-scenes-02.webp
git add -- public/media/gallery/videos/clips/.gitkeep
git add -- public/media/gallery/photos/.gitkeep public/media/gallery/videos/.gitkeep
```

The last line stages removal of the two redundant tracked parent markers. The old hero and photo leaf `.gitkeep` markers are absent and must not be staged as files. Do not stage ignored download JPEGs, QA screenshots or confidential originals. No files were staged, committed, pushed or deployed in this refinement.

**Assessment: CONDITIONAL PASS** for development; publication remains blocked.

## Phase 06A.1 — Licensed sample video integration (22 December 2026)

Starting HEAD remained `9406566`; all Phase 06A changes above were already present and uncommitted. This section supersedes the historical statements above that the three Gallery videos were missing. The existing Gallery composition, photo records, hero media, filters, pagination and shared native dialog were retained. Three **temporary Pexels clips** and WebP poster frames now fill the existing video IDs. The poster path is `public/media/gallery/videos/posters/`, as requested in Phase 06A.1; `src/config/media.mts` and `docs/CONTENT_GUIDE.md` were updated from the earlier `media/gallery/posters/` reservation. The redundant untracked `clips/.gitkeep` marker was removed. No supplied client asset was overwritten.

The selected sources are [Kmeel.com Videos' sunlit shallow-water footage](https://www.pexels.com/video/a-coral-reef-with-algae-growing-on-it-19389720/), [Rose Santana's sea-turtle footage](https://www.pexels.com/video/a-sea-turtle-swimming-over-a-coral-reef-12313511/) and [Tom Fisk's scuba-diver footage](https://www.pexels.com/video/beauty-under-the-sea-1457024/). Their individual pages showed free-use status, and the [Pexels License](https://www.pexels.com/license/) permits online commercial use and modification without mandatory attribution. Person, property and trademark clearance remains pending. Exact provenance, source filenames, creators, license, output specifications and restrictions are in `GALLERY_MEDIA_SOURCES.md`. The download date is 22 December 2026. The original source files and portable FFmpeg 9.1 tool are confined to ignored `tmp/phase06a/`; no new npm dependency or runtime media service was introduced.

| Category / local video | Measured duration and output | Poster | Source-audio handling |
| --- | --- | --- | --- |
| Underwater / `videos/clips/underwater-01.mp4` | 13.480 s, H.264, 1280×720, 25 fps, **5,940,994 B** | `videos/posters/underwater-01.webp`, 110,130 B | No source audio track; output silent. |
| Marine life / `videos/clips/marine-life-01.mp4` | 8.008 s, H.264, 1272×720, 29.97 fps, **3,061,401 B** | `videos/posters/marine-life-01.webp`, 106,054 B | No source audio track; output silent. |
| Diving experiences / `videos/clips/diving-experience-01.mp4` | 18.018 s, H.264, 1280×720, 29.97 fps, **4,942,274 B** | `videos/posters/diving-experience-01.webp`, 66,398 B | Source contained AAC; output excludes it. Source audio was not independently transcribed. |

All three output MP4 files use fast-start metadata. Videos total **13,944,669 B** stored; posters total **282,582 B**. These sizes are deployment storage, not initial page transfer. Gallery records now contain measured durations, actual dimensions, factual descriptions, Pexels provenance and explicit silent-audio status. No empty VTT captions were created. The `gallery-validation.mts` release check requires descriptive duration metadata and either explicit silent status or captions for meaningful/unreviewed audio. Media and content fingerprints bind the new fields, files and poster bytes. All three records remain `demonstration: true`, `rights: pending`, with draft content and media approvals. The conditional disclosure now reads **“Illustrative underwater photography and footage.”**

The video tiles use edge-to-edge local posters in the existing grid, a centered always-visible 56px play affordance, a small measured duration and the existing hover caption treatment. The fullscreen viewer keeps native controls, no autoplay, `preload="none"`, contained sizing and the accepted photo navigation. It no longer captures arrow keys when the video itself has focus. Video elements unmount on selection change or close; the original photo gallery and dive-site viewer remain on the shared dialog implementation.

### Actual browser and network checks

Headless **Chrome** on Windows was tested at **320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px**, plus **740×360** landscape. All three local posters loaded at every listed width. Video play affordances were visible without hover, the Videos filter showed exactly three videos, and the page had no horizontal overflow, external request, failed response or browser page error. All ten application routes returned 200. The initial Gallery `PerformanceResourceTiming.transferSize` sum ranged from **609,365 to 1,233,685 B** across the tested viewports and cache states; this is a browser resource-transfer observation, not total stored media size or a universal cold-cache benchmark. **Zero MP4 requests** occurred on initial load or after filtering. In the playback context, opening a video made no MP4 request before Play; each initial Play requested only its selected local clip. Four MP4 requests occurred across three clips because later seeking caused a second range request for the diver clip. No external stock URL, cookie or browser storage request was observed.

All three clips were **actually decoded and played in Chrome**, with measured `videoWidth`/`videoHeight` and duration matching the table. Each was paused, sought, resumed, advanced to completion and replayed. Closing detached the video element, restored opener focus and preserved scroll position. Video-to-video navigation mounted one paused destination; photo-to-video and video-to-photo navigation worked in the current visible collection. The video element had native controls and no autoplay property. ArrowRight while the video had focus did not change Gallery media. On mobile reduced-motion emulation, the sea-turtle clip completed and replayed, while dialog animation duration was `0s`. Landscape close, previous, next and caption bounds remained within the viewport. A deliberately blocked local MP4 request retained the matching poster, although Chrome's own loading indicator was visible while the request stalled; this network-failure observation is separate from the earlier server-side missing-file placeholder test. The Dive Site Explorer viewer, photo viewer, all six centered 44px map markers and ten routes passed a separate regression script.

Screenshots in ignored `tmp/phase06a/screenshots/`: `video-desktop-grid-1440.png`, `video-desktop-hover.png`, `video-category-filter.png`, `video-fullscreen-desktop.png`, `video-mobile-grid-390.png`, `video-fullscreen-mobile.png`, `video-mobile-landscape.png`; `video-request-blocked.png` records the blocked-request poster. Browser results are in ignored `tmp/phase06a/video-browser-results.json`. A short recording was not captured because Playwright's optional recording helper is unavailable. Safari, Firefox, physical mobile devices and screen readers were not tested. Native controls were present and Chrome media APIs were exercised; individual native-control hit targets were not separately automated.

### Technical checks and release state

Node.js `v24.22.1`, npm `11.20.0`. Final `npm.cmd run lint` exit **0**; `npm.cmd run typecheck` exit **0**; `npm.cmd test` exit **0**, **48 passed / 0 failed**; `npm.cmd run build` exit **0**, Next.js 16.4.6, 14 static outputs including ten routes; `npm.cmd audit --audit-level=low` exit **0**, 0 vulnerabilities. `npm.cmd run check:launch` exit **1** as expected. For the three new videos it reported pending verified usage rights, separate media approval, demonstration status and written content approval; it did **not** report missing video/poster files or unregistered video assets. Other site asset, homepage media, local-map, dive-site-coordinate, package, legal and draft-content blockers remain. A production-signalled `npm.cmd run build:vercel` without `TANGO_RELEASE_COMMIT` exited **1** with the exact-commit authorization error. No safeguards were bypassed or approvals granted.

Created by 06A.1: three `public/media/gallery/videos/clips/*.mp4`, three `public/media/gallery/videos/posters/*.webp`. Modified by 06A.1: `AGENTS.md`, `README.md`, `docs/ARCHITECTURE.md`, `docs/CONTENT_GUIDE.md`, `docs/DESIGN_SYSTEM.md`, `docs/PROJECT_SPEC.md`, `docs/GALLERY_MEDIA_SOURCES.md`, this QA report, `src/app/gallery/page.tsx`, `src/app/globals.css`, `src/components/gallery/fullscreen-media-viewer.tsx`, `src/components/gallery/gallery-collection.tsx`, `src/config/media.mts`, `src/content/gallery-validation.mts`, `src/content/gallery.mts`, `src/types/content.ts`, `tests/gallery.test.mts`. The untracked clips `.gitkeep` marker was removed after populating its directory. No runtime dependency was added. Decisions within the brief: use local Pexels footage rather than hotlinks, omit the source AAC track from the diver clip, and use a measured 18-second excerpt of the longer diver source. Browser test and raw source files stay ignored under `tmp/`.

For a future **explicitly approved** combined Phase 06A checkpoint, verify `git status --short --untracked-files=all` and `git diff --check`, then use the exact reviewed staging paths below. Do not stage now:

```sh
git add -- AGENTS.md README.md docs/ARCHITECTURE.md docs/CONTENT_GUIDE.md docs/DESIGN_SYSTEM.md docs/LAUNCH_CHECKLIST.md docs/PROJECT_SPEC.md docs/PHASE_06A_QA.md docs/GALLERY_MEDIA_SOURCES.md
git add -- scripts/content-fingerprint.mts src/app/gallery/page.tsx src/app/globals.css src/components/dive-site-explorer/site-explorer.tsx src/components/gallery/fullscreen-media-viewer.tsx src/components/gallery/gallery-collection.tsx
git add -- src/config/media.mts src/content/gallery-validation.mts src/content/gallery.mts src/content/launch-readiness.mts src/content/pages.mts src/content/records.mts src/lib/gallery-collection.mts src/types/content.ts tests/content-approval.test.mts tests/gallery.test.mts
git add -- public/media/gallery/hero/gallery-hero.webp public/media/gallery/hero/gallery-hero-mobile.webp
git add -- public/media/gallery/photos/underwater/underwater-01.webp public/media/gallery/photos/underwater/underwater-02.webp public/media/gallery/photos/underwater/underwater-03.webp public/media/gallery/photos/underwater/underwater-04.webp
git add -- public/media/gallery/photos/marine-life/marine-life-01.webp public/media/gallery/photos/marine-life/marine-life-02.webp public/media/gallery/photos/marine-life/marine-life-03.webp public/media/gallery/photos/marine-life/marine-life-04.webp
git add -- public/media/gallery/photos/diving-experiences/diving-experience-01.webp public/media/gallery/photos/diving-experiences/diving-experience-02.webp public/media/gallery/photos/diving-experiences/diving-experience-03.webp
git add -- public/media/gallery/photos/dive-sites/dive-site-01.webp public/media/gallery/photos/dive-sites/dive-site-02.webp
git add -- public/media/gallery/photos/behind-the-scenes/behind-the-scenes-01.webp public/media/gallery/photos/behind-the-scenes/behind-the-scenes-02.webp
git add -- public/media/gallery/videos/clips/underwater-01.mp4 public/media/gallery/videos/clips/marine-life-01.mp4 public/media/gallery/videos/clips/diving-experience-01.mp4
git add -- public/media/gallery/videos/posters/underwater-01.webp public/media/gallery/videos/posters/marine-life-01.webp public/media/gallery/videos/posters/diving-experience-01.webp
git add -- public/media/gallery/photos/.gitkeep public/media/gallery/videos/.gitkeep
git diff --cached --check
git diff --cached --name-only
```

The final `.gitkeep` command stages removal of two tracked redundant parent markers. The old Gallery photo/hero leaf markers and clips marker are absent. The confidential proposal PDF, source MP4 downloads, encoder, QA screenshots, private media and build outputs are excluded. No files were staged, committed, pushed or deployed.

**Phase 06A.1 assessment: CONDITIONAL PASS for development. Production publication remains blocked.**

## Phase 06A.2 — Homepage Gallery media synchronization (22 December 2026)

Starting HEAD is `9406566`; Phase 06A and 06A.1 remain uncommitted. The user-reported Homepage placeholders were caused by `homepageContent.gallery.mediaSlugs` still selecting the old `gallery-01` through `gallery-05` reservations. Those paths had no files and no `publicationRecords.galleryMedia` entries. This predates the Phase 06A.1 video change. No supplied Homepage screenshot was attached to this turn; diagnosis used the source and the browser render.

The Homepage now selects exactly three existing Gallery photo records, in order:

| Position | Media slug | Existing local file | Verified visible subject |
| --- | --- | --- | --- |
| Left portrait | `gallery-diving-experiences-01` | `public/media/gallery/photos/diving-experiences/diving-experience-01.webp` | Diver seen from behind above a reef. |
| Center landscape | `gallery-diving-experiences-02` | `public/media/gallery/photos/diving-experiences/diving-experience-02.webp` | Diver and sea turtle over a reef. |
| Right tall crop | `gallery-marine-life-03` | `public/media/gallery/photos/marine-life/marine-life-03.webp` | Coral formation with small orange fish. |

I inspected the actual WebP files before choosing them. The third landscape source receives the existing tall container crop around the central coral; no bytes or file paths were changed. The existing editorial grid, stagger, heading, link, typography and section position remain. `next/image` uses viewport-appropriate `sizes` and lazy loading. The new `EditorialImage` client boundary only handles a late optimized-image error; the server-side file check remains, so absent files are not requested at render. Both paths keep the fixed-ratio frame and labelled fallback. The small disclosure, **“Illustrative underwater photography.”**, appears only when an available selected temporary stock photo is present. No copies, downloads, external URLs or dependencies were added.

The old five `homepageMedia` reservations were removed from `src/config/media.mts` because no content or component used them after the selection changed. The selected slugs live only in `homepage.mts`; actual path, factual alt text, stock provenance, rights and approval remain in the existing Gallery records. `homepage-validation.mts` now requires exactly three unique registered photos. The root page fingerprint binds selection and order; each selected Gallery record has a written-content fingerprint and separate byte/rights-bound media fingerprint. No approval status changed.

### Browser and regression verification

Headless **Chrome** against the optimized local QA build loaded all three photographs with nonzero natural dimensions at **320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px**. Each width requested exactly the three selected local optimized images after scrolling to the section, with no Gallery MP4, external request, failed response, page error, placeholder text or horizontal overflow. The three images retained `loading="lazy"`. A deliberately aborted request for the first image produced one labelled fallback and two intact photos, with no broken icon or layout collapse. The gallery link navigated to `/gallery`; the Homepage hero video and poster elements remained present, and the back-to-top button returned the page to the top.

Cross-page Chrome checks: ten routes returned 200; Gallery showed 12 then 18 items after Load more, filtered Marine life to five, and advanced the fullscreen photo counter. All three sample Gallery MP4s were actually decoded, played, paused, sought, completed and replayed in a separate repeated playback run. Video navigation and close stopped playback; the Dive Site Explorer fullscreen viewer still opened and closed, and its six map marker numbers remained centered in 44px markers. The package page still had three sections and its native details expanded. Browser captures and test JSON are ignored under `tmp/phase06a/`. These checks do not establish Safari, Firefox, physical-device or screen-reader behaviour; those were unavailable.

Screenshots: `tmp/phase06a/screenshots/homepage-gallery-desktop-1440.png`, `homepage-gallery-desktop-1920.png`, `homepage-gallery-tablet-768.png`, `homepage-gallery-mobile-390.png`, `homepage-gallery-mobile-320.png`, `homepage-gallery-missing-media-fallback.png`, `homepage-full-desktop.png`, `homepage-full-mobile.png`. The first five and two full-page captures show actual photographs. Browser result JSON: `tmp/phase06a/homepage-gallery-browser-results.json` and `video-browser-062-results.json`.

### Technical checks and release state

Node.js `v24.22.1`. Final lint **exit 0**; typecheck **exit 0**; tests **exit 0, 52 passed / 0 failed**; build **exit 0**, 14 static outputs including ten application routes; npm audit **exit 0**, zero vulnerabilities; `git diff --check` **exit 0** with only Windows line-ending warnings. `check:launch` **exit 1 as expected**. It no longer reports `gallery-01` through `gallery-05` as missing Homepage photos; it still reports the separate, genuine `home-introduction` and `explorer-preview` missing records plus draft stock rights/media approvals, other draft content, map and asset blockers. A production-signalled `build:vercel` without `TANGO_RELEASE_COMMIT` **exited 1** on exact-commit authorization. No release gate was weakened.

Phase 06A.2 modified `AGENTS.md`, `README.md`, `docs/ARCHITECTURE.md`, `docs/CONTENT_GUIDE.md`, `docs/DESIGN_SYSTEM.md`, `docs/LAUNCH_CHECKLIST.md`, `docs/PROJECT_SPEC.md`, this QA report, `src/app/globals.css`, `src/components/home/editorial-media.tsx`, `src/components/home/gallery-preview.tsx`, `src/config/media.mts`, `src/content/homepage-validation.mts`, `src/content/homepage.mts`, and `tests/content-approval.test.mts`. It created `src/components/home/editorial-image.tsx`, `src/lib/homepage-gallery.mts` and `tests/homepage-gallery.test.mts`. No media file was modified. The unrelated untracked `.vscode/settings.json` was preserved and is **excluded** from the proposed checkpoint. No files were staged, committed, pushed or deployed.

For a future combined Phase 06A checkpoint, the explicit staging commands **above already include** all Phase 06A.2 source and test files. Recheck the working tree before using them; do not stage `.vscode/settings.json` or ignored QA/source files. Decisions within the approved brief were the three photographic selections and the small error-only client boundary.

**Phase 06A.2 assessment: CONDITIONAL PASS for development. Production publication remains blocked.**

## Final Phase 06A development checkpoint verification (22 December 2026)

The user visually accepted the seven reviewed Gallery and Homepage media states and authorized one **local development commit**. Pre-commit HEAD was `9406566afccf5e0ac2bc5110a2bc07a42f69cd5c`; the index was empty. The pending inventory matched Phase 06A, 06A.1 and 06A.2, apart from unrelated untracked `.vscode/settings.json`, which is expressly excluded from the staging commands above. The two tracked `.gitkeep` deletions are expected: the parent Gallery photo and video directories now contain real media. No package manifest or lockfile changed.

Official [Unsplash](https://unsplash.com/license) and [Pexels](https://www.pexels.com/license/) licence pages were rechecked. They permit the intended free commercial website use and modification, with restrictions against unmodified resale or competing stock redistribution. The three Pexels source pages remain marked free; the Unsplash records retain individual source URLs and creator names above. The optimized files are bundled as website media, not offered as a stock library. This licence review does **not** clear depicted-person, property or trademark rights; [Unsplash's releases guidance](https://help.unsplash.com/en/articles/2612329-releases-and-trademarks) expressly cautions that further permissions may be needed. Rights fields stay pending, media and content approvals stay draft, and demonstration flags remain true. Visual acceptance is not publication authorization.

Fresh Node.js **v24.22.1** / npm **11.20.0** verification: `npm run lint` exit **0**; `npm run typecheck` exit **0**; `npm test` exit **0**, **52 passed / 0 failed**; `npm run build` exit **0**, 14 static outputs including ten application routes; `npm audit --audit-level=low` exit **0**, **zero vulnerabilities**; `git diff --check` exit **0** with Windows line-ending warnings only. `npm run check:launch` exited **1** with **219 reported blockers** including draft site assets, stock rights and approvals, missing Homepage introduction/explorer records, draft pages, local map and unverified dive-site data. The old five Homepage Gallery selections are absent from the blockers. A production-signalled `npm run build:vercel` with no `TANGO_RELEASE_COMMIT` exited **1** with the required exact-commit authorization error. The local QA `/gallery` response carried `X-Robots-Tag: noindex, nofollow` and noindex metadata; its sitemap contained no URL entries.

Focused headless Chrome reruns against the optimized QA build passed: all three Homepage photographs decoded at 320–1920px with no Gallery MP4 or external request and a successful blocked-image fallback; Gallery initially requested **zero MP4 files**, showed 12 then 18 items, filtered categories, opened and advanced the photo viewer; all three videos actually played, paused, sought, completed and replayed, and navigation/close stopped playback; Dive Site Explorer viewer and six 44px centered geographical markers passed; all ten routes returned 200. No browser page errors were recorded. QA scripts/results and screenshots remain ignored under `tmp/phase06a/`. Safari, Firefox, physical devices and assistive technologies were unavailable; their behaviour is not claimed as tested.

Media intended for the commit: **15** Gallery photo WebP files (**4,798,358 B**), **2** hero WebP files (**900,114 B**), **3** MP4 clips (**13,944,669 B**) and **3** derived WebP video posters (**282,582 B**); **23 media files, 19,925,723 B** in total. Registered records, public-file inventory and byte-bound approval checks remain active. `.gitignore` excludes the confidential proposal PDF, `/private/`, `/tmp/`, build output, dependencies and credentials; `.vercelignore` also excludes the proposal, private media, QA artifacts, source logo PNG, generated output and credentials. The unrelated `.vscode/settings.json` is not part of the explicit staging list and must remain untracked. No file has been approved for public release.

**Pre-commit conclusion: PASS for a local development checkpoint; public release remains blocked.** The commit hash belongs in the final checkpoint report after the commit, not in a separate documentation-only commit.
