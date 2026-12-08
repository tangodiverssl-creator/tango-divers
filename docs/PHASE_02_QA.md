# Phase 02B correction and verification report

Date: 8 December 2026. HEAD: 559552a (Phase 02 branding/navigation checkpoint). Phase 02B preserved the uncommitted media follow-up and existing visual edits, WebP derivative and redundant-marker deletions. No commit, push, deployment, machine-wide runtime change or complete Phase 03 development occurred.

## Audit context and implemented corrections

The previous final audit was CONDITIONAL PASS: small draft-notice contrast dropped to approximately 2.87:1 on a bright desktop frame; the emblem was too small to read; mobile links and footer headings used the wrong font families; media approval coverage and documentation needed reconciliation. The original proposal remains absent. This work uses AGENTS.md, the conversation audit and recorded project scope; it does not claim a fresh proposal review.

At entry, some targeted CSS changes and logo.webp already existed. The hero-copy CSS was not connected to content. The final implementation connects that localized protection, keeps the notice visible on opaque navy, and finishes emblem/wordmark markup. Global video tint is only 20% navy, copy protection 76% navy and homepage navigation 72% navy, becoming solid after 48px scroll. The original ocean colours and rays remain visible outside the content area.

Brand uses an empty image alt plus a single named home link; adjacent uppercase Manrope text avoids reliance on miniature artwork lettering. Emblem sizes are 48px mobile, 60px desktop, 112px footer. Header height remains 88px. Mobile navigation uses Inter; footer headings use Manrope. Existing local fonts and licences are unchanged.

## Media inventory and preservation

| File | Bytes | Dimensions | Notes |
| --- | ---: | --- | --- |
| public/brand/logo.png | 2,519,658 | 1254 x 1254 | Original transparent sRGB PNG, untouched |
| public/brand/logo.webp | 188,252 | 384 x 384 | Existing transparent lossless VP8L derivative retained |
| public/media/hero/background-desktop.mp4 | 1,718,946 | 1600 x 814 | H.264, 24fps, 188 frames, 7.833s, no audio |
| public/media/hero/background-mobile.mp4 | 656,560 | 486 x 860 | H.264, 24fps, 188 frames, 7.833s, no audio |
| public/media/hero/background-poster.webp | 57,144 | 1440 x 732 | Unchanged WebP |
| public/media/hero/background-poster-mobile.webp | 25,942 | 486 x 860 | Unchanged WebP |
| public/media/hero/background.mp4 | 5,598,316 | 1920 x 1080 | Unused source video with audio, unchanged |

SHA-256 comparison against the entry snapshot confirms all originals and the existing derivative are unchanged. The WebP is 92.53% smaller and exceeds 3x the largest 112px rendered emblem. Existing Sharp tooling inspected it; no dependency was installed and no existing file overwritten. The VP8L chunk confirms lossless WebP encoding. Its original encoder settings are unknown. Visual comparison at 336px preserved the artwork; comparing the resized PNG and WebP composited over navy gives approximately 0.81/255 channel RMSE. Differences in invisible transparent RGB were excluded from this visual comparison.

The original unused background.mp4 has no source/configuration/content reference. Moving it to private source storage is recommended, but neither it nor logo.png was moved or deleted. The already-deleted .gitkeep files in populated brand/hero directories remain deleted; empty leaf markers remain.

## Contrast methodology and results

The historical 2.87:1 result was sampled at text glyph positions over desktop playback. Phase 02B retains that history rather than presenting a new before measurement as identical to the earlier audit, because the entry working tree already included partial contrast edits.

Browser canvas sampling seeks to the midpoint of every expected frame, (frameIndex + 0.5)/24, for all 188 frames of each supplied 24fps video. It scans every decoded pixel for per-channel maxima and computes conservative contrast after the actual overlay layers; independently maximal channels can only make this bound more conservative. Both complete poster images are scanned too. The 6-second bright region is included. This is browser-decoded frame-position sampling, not proof from a separate exhaustive codec decoder. A mathematical all-white-frame bound safeguards against unobserved brighter pixels, cropping and seek precision.

| Foreground | Before | After conservative minimum |
| --- | --- | ---: |
| Draft notice | Approximately 2.87:1 in prior audit | 9.78:1, opaque navy backing |
| Hero heading/supporting text | Not previously exhaustively measured | 9.95:1 |
| Navigation/wordmark | Not previously exhaustively measured | 8.84:1 |
| Cyan header focus | Not previously exhaustively measured | 5.03:1 |
| Mobile control border on header | Not previously exhaustively measured | 4.89:1 |
| Pause/resume text | Solid navy | 17.68:1 |
| Pause/resume cyan focus on navy halo | Not previously measured | 10.07:1 |
| Primary CTA navy on cyan | 10.07:1 | 10.07:1 |

A separate rendered-glyph comparison at 0, 2, 4 and 6 seconds confirms the corrected notice at 9.78:1 on desktop and mobile. Text was made transparent only in the temporary browser measurement, retaining its background; application source and visible notice were not hidden. No claim of complete WCAG conformance is made.

## Publication safeguards

The five siteAssets approvals derive from centralized config/media.mts and reuse the existing safe-file SHA-256 helper. Each fingerprint includes logical identifier, exact path and bytes. Required registry entries, file presence, approved status, approval reference and fingerprint must all pass. Current assets remain draft. The fingerprint CLI supports siteAssets/logo, desktopVideo, mobileVideo, desktopPoster and mobilePoster.

The release inventory scans the entire public tree and rejects unregistered files and symbolic links. Allowed business assets are the required site assets and gallery source/poster/caption records, all of which are subject to approval checks. Two local fonts, their licences and empty .gitkeep markers are technical exceptions. Original logo.png and unused background.mp4 are excluded in .vercelignore, but also cause the inventory check to fail if a deployment mechanism still includes them. See ARCHITECTURE.md for the clean release-input procedure. Noindex and conditional rendering are not access controls. Hosted exclusions/access protection were not tested or deployed.

## Browser checks

Chrome through existing Playwright tested 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px widths at 900px height. No horizontal overflow on home/contact; desktop navigation stays on one row. Header remains 88px on scroll. All applicable menu checks pass: initial focus, aria-expanded, native modal isolation, forward/reverse Tab cycling, Escape, close button, focus restoration, scroll lock, destination dismissal, active route and resize-to-desktop dismissal.

Correct mobile/desktop sources were requested with one video URL per page, no initial video under reduced motion and no video requests on interior pages. Pause/resume, live reduced-motion changes and simulated autoplay denial passed. Fonts are confirmed loaded locally with correct families. No external requests, application JavaScript errors or cookies were observed. Initial CLS observations remain below 0.001; these controlled checks are not field performance metrics.

Reflow equivalents of 200% zoom (640 x 450 at scale 2) and 400% (320 x 225 at scale 4), relative to 1280 x 900, passed horizontal-overflow checks; short modal menus scroll and destinations remain reachable. Native browser zoom UI was not exercised. Safari, Firefox, physical touch devices and screen readers were not tested. Visual approval remains the user's decision.

## Actual technical verification

Node 24.22.1 and npm 11.20.0 were selected for all QA. Machine default remains Node 26.13.1; README gives current-terminal and VS Code user-setting steps plus new-terminal verification. No system installation or setting was changed.

| Command | Exit | Result |
| --- | ---: | --- |
| npm run lint | 0 | No errors/warnings |
| npm run typecheck | 0 | Passed |
| npm test | 0 | 19 passed, 0 failed/skipped |
| npm run build | 0 | All ten application routes statically built |
| npm audit | 0 | 0 vulnerabilities |
| npm run content:fingerprint -- siteAssets/logo | 0 | SHA-256 fingerprint printed; no approval granted |
| npm run check:launch | 1 | Expected: five draft assets, two retained source masters, ten draft pages and three required empty collections |
| Production-signalled build:release without authorization | 1 | Expected: requires TANGO_RELEASE_COMMIT |

The 19 tests include existing WhatsApp, page/gallery fingerprint and exact-commit authorization checks plus four focused site-asset/inventory regression cases. Each of the five site assets rejects byte changes, missing files and draft status. Missing registry entries, verified-only approvals, changed paths, invalid references, traversal and unregistered public files are also covered. An entirely approved fixture passes, avoiding an always-failing gate.

All ten routes returned 200 with one h1, HTML/header noindex and no production canonical; sitemap empty. Private proposal, docs, .env and AGENTS paths return 404. Original proposal is absent locally and remains excluded from Git/deployment inputs.

## Files and evidence

Modified in this task: .vercelignore, AGENTS.md, README.md, docs/ARCHITECTURE.md, CONTENT_GUIDE.md, DESIGN_SYSTEM.md, PROJECT_SPEC.md, LAUNCH_CHECKLIST.md, this report; scripts/content-fingerprint.mts; src/config/media.mts; src/content/launch-readiness.mts and publication-fingerprint.mts; src/components/layout/brand.tsx and content-page.tsx; src/components/home/hero-background.tsx; src/app/globals.css; tests/content-approval.test.mts.

Created: src/content/site-assets.mts and ignored QA artifacts. Preserved pre-existing additions: public/brand/logo.webp, src/components/home/hero-media.tsx and homepage wiring. Preserved pre-existing deletions: public/brand/.gitkeep and public/media/hero/.gitkeep. No user media was deleted, moved or recompressed. No dependencies or lockfile changes.

Before screenshots: tmp/phase02b/before-{320,390,768,1024,1280,1440}.png capture the entry working tree, which already contained partial user edits. Historical audited baseline screenshots remain under tmp/final-audit/. After screenshots: tmp/phase02b/after-{width}.png for all nine widths, footer-1440.png, footer-390.png, menu-390.png, home-1440-scrolled.png and contact-1440.png. Logo comparison images: logo-original-preview.png and logo-webp-preview.png. Frame samples/results: frame-contrast.json, supplemental.json; browser results: browser.json; reflow results: reflow.json. Command logs are alongside these files. All QA artifacts are Git/deployment-excluded.

## Remaining approvals and checkpoint

Review the screenshots for visual acceptance. Written content/media permissions, final route content, source-master release exclusions and hosted access protection remain launch blockers. Obtain the missing proposal privately before any fresh proposal audit. Do not begin Phase 03 without explicit instruction.

Routine in-scope decisions: retain the existing 384px lossless derivative; 48/60/112px emblems; preserve the existing 20%/76%/72% localized overlay direction; strict public inventory rather than deleting source assets; viewport-equivalent zoom testing. No out-of-scope feature or publication approval was assumed.

Recommended commit after explicit user approval: `fix: finalize Phase 02 media and accessibility`. No staging or commit was performed. Review with git status --short, git diff --check and git diff before staging the explicit paths below.

```powershell
git add -- .vercelignore AGENTS.md README.md docs/ARCHITECTURE.md docs/CONTENT_GUIDE.md docs/DESIGN_SYSTEM.md docs/PROJECT_SPEC.md docs/LAUNCH_CHECKLIST.md docs/PHASE_02_QA.md
git add -- public/brand/logo.webp public/brand/.gitkeep public/media/hero/.gitkeep
git add -- scripts/content-fingerprint.mts src/app/globals.css src/app/page.tsx src/components/layout/brand.tsx src/components/layout/content-page.tsx src/components/home/hero-background.tsx src/components/home/hero-media.tsx src/config/media.mts src/content/site-assets.mts src/content/launch-readiness.mts src/content/publication-fingerprint.mts tests/content-approval.test.mts
git diff --cached --check
git diff --cached --stat
git diff --cached
git status --short
```

Re-run lint, typecheck, test, build and audit on Node 24 if staged content changes. Review the staged paths for private evidence and credentials. Do not commit, push or deploy until explicitly authorized.

Outcome: CONDITIONAL PASS for Phase 02B. Targeted local technical/accessibility checks pass; user visual acceptance and the clearly listed manual/hosted reviews remain pending. No complete Phase 03 work was started.
