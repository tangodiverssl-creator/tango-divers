# Phase 06B — About & Safety QA

## Scope and source

Starting HEAD: `f5079bc` with a clean working tree. The original Phase 06B prompt was not available in this conversation or workspace; this implementation uses the supplied amendment, `docs/PROJECT_SPEC.md` and existing project conventions. The confidential original proposal remains outside the intended Git and deployment inputs. This report does not claim a fresh proposal review.

The `/about-safety` draft now has a compact static hero, a neutral business introduction, one instructor profile, a safety disclosure list, an equipment section, draft safety FAQs and a final general WhatsApp enquiry. No additional instructor, business history, operational guarantee or credential detail was invented. Page and instructor content remain drafts; client supply is not independent credential verification or production approval.

## Instructor and architecture

`src/content/about-safety.mts` holds the exact client-supplied name, designation, qualifications, languages, first-person biography and teaching philosophy. `src/types/content.ts` supports stable IDs and future additional verified profiles. `src/components/about-safety/about-safety-page.tsx` renders the editorial page; `instructor-photography.tsx` is the only new interactive island and reuses the native fullscreen viewer. The profile presents Chamindu solely as an instructor. The PADI logo is reserved but hidden until official asset and use authorization are supplied. No business accreditation is implied.

Four original instructor media paths, hero paths and equipment path are reserved in `src/config/media.mts`; see [media sources](ABOUT_SAFETY_MEDIA_SOURCES.md). Missing media uses stable CSS frames and no failed image requests. Instructor photographs with an uninspected alt description do not render; after inspection, set truthful alt text in the media record. The viewer includes only available, described photographs.

The existing release gate now checks the page record, instructor record, six independent credential statuses, photo rights, logo authorization, all registered media references, file presence and separate byte-bound media approvals. Draft FAQs are omitted from authorized public builds pending approval. Never put private verification evidence in `public/`.

## Required publication review

- Confirm identity and spelling; PADI OWSI credential and current teaching status; IDC, specialty ratings and EFR/First Aid details and validity.
- Obtain portrait and three supporting-photo publication permissions; inspect images and write accurate alt text.
- Obtain an official PADI logo and written trademark/logo-use authorization before showing it.
- Approve business introduction, safety text, equipment information, FAQs, page copy and final instructor profile separately. Recalculate fingerprints after all text, media and rights changes.
- Complete all pre-existing launch blockers. A development preview is not publication approval.

## Verification

Node `v24.22.1`, npm `11.20.0`:

| Check | Result |
| --- | --- |
| `npm run lint` | Exit 0 |
| `npm run typecheck` | Exit 0 |
| `npm test` | Exit 0; 56 passed, 0 failed (four new focused About & Safety tests) |
| `npm run build` | Exit 0; all ten application routes statically generated |
| `npm audit --audit-level=low` | Exit 0; zero vulnerabilities |
| `npm run check:launch` | Exit 1 as expected; 272 blocker lines, including credential, rights, missing-media and page-approval requirements |
| Production-signalled `npm run build:release` without `TANGO_RELEASE_COMMIT` | Exit 1; exact-commit authorization rejected |
| `git diff --check` | Exit 0; line-ending conversion warnings only |

Headless Google Chrome via Playwright tested `/about-safety` at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px with reduced motion. Each width returned HTTP 200 with one H1 and one instructor; keyboard Enter opened and closed the native safety disclosure. No horizontal overflow, broken loaded images, browser page errors, failed requests, external requests or rendered PADI logo were observed. The ten application routes returned HTTP 200. The QA response returned `X-Robots-Tag: noindex, nofollow`; the QA sitemap omitted `/about-safety`. Browser data is in ignored `tmp/phase06b/browser-results.json`.

Screenshots (ignored QA artifacts):

- `tmp/phase06b/screenshots/desktop-instructor-profile.png`
- `tmp/phase06b/screenshots/desktop-instructor-qualifications.png`
- `tmp/phase06b/screenshots/mobile-instructor-profile.png`
- `tmp/phase06b/screenshots/mobile-instructor-qualifications.png`
- `tmp/phase06b/screenshots/desktop-about-full.png`
- `tmp/phase06b/screenshots/mobile-about-full.png`

The fullscreen instructor-photo viewer could not be exercised with actual original portraits because none were supplied. Browser checks covered neutral placeholders only; no physical devices, other browser engines or assistive technologies were tested. Real-photo cropping, alt descriptions, PADI artwork placement and contrast over future hero imagery still require review when approved assets arrive. The earlier headless browser capture of a whole section showed a sticky-header screenshot artifact; the final named screenshots use viewport captures.

## Decisions and remaining work

Neutral business, safety, equipment and FAQ copy was written as draft to complete the page structure without claiming verified operations. No stock media was sourced for this phase; the authorized option remains available for general scenes after provenance review. The original Phase 06B brief was unavailable, so this work follows the amendment and documented project scope. No dependency was added. Do not stage, commit, push, deploy or begin Phase 06C before visual review and further instruction.

## Phase 06B.1 — design completion and visual refinement (2026-12-23)

This section supersedes the earlier **missing general photography** and **no stock sourced** status above. Starting HEAD remained `f5079bc`; Phase 06B changes were uncommitted and preserved. The separate original proposal PDF was not freshly reviewed; the documented scope and self-contained amendment governed this refinement.

### Design and content

- The compact static hero now renders licensed illustrative underwater photography through separate 1920 × 1080 desktop and 1080 × 1440 mobile WebPs, behind the existing navy scrim. There is no About-page video.
- The business introduction now uses an image-first editorial composition and directly references the existing Gallery record `gallery-underwater-03`, without duplicating its file. The conditional “Illustrative diving photography.” notice appears once while selected available stock records remain.
- The dark safety section now pairs a preparation photograph with five independent native disclosures: Before your dive; Equipment preparation; Diver readiness and supervision; Weather and sea conditions; Emergency preparedness. Text asks customers to confirm arrangements and makes no operational guarantee.
- The equipment section now shows local scuba-equipment photography and neutral copy about equipment, inclusions, preparation, maintenance questions and emergency arrangements. It does not claim that Tango Divers owns or provides the pictured gear.
- The sole instructor's name, designation, first-person biography, four qualifications, English/Sinhala languages, philosophy and exact closing statement were preserved. The name and designation now have distinct hierarchy, the qualification list has subtle semantic markers, and philosophy and closing statement have separate editorial treatment. Original photo slots remain neutral and do not open empty viewer entries. No PADI logo renders.

The mobile-designation issue was a **fixed-control overlap**: at 768px the designation extended to x=727 while the back-to-top control began at x=689 in the same viewport band. The page-local role width now reserves the control's space through 1023px; the global control is unchanged. Browser geometry checks found no intersection at any of the nine standard widths after the correction (at 320px, text ended at x=244 and the control began at x=252). No text is truncated.

### Media and rights

New WebPs: `about-hero.webp` 52,288 B, `about-hero-mobile.webp` 37,030 B, `preparation-01.webp` 69,082 B, and `equipment.webp` 168,982 B; combined stored new image bytes **327,382 B**. The reused Gallery image is 111,272 B and is not copied. Source, creator, individual URLs, licence links, dimensions, restrictions and outstanding rights review are in [About & Safety media sources](ABOUT_SAFETY_MEDIA_SOURCES.md). Stock photos are draft demonstrations; their file bytes and metadata remain approval-bound. Two separately supplied, unapproved files (`portrait.jpeg` and `padi-logo.webp`) were preserved unchanged, excluded from Git and Vercel, and not rendered. The four reserved original instructor WebPs and authorized PADI SVG remain missing.

### Actual verification

Node `v24.22.1`, npm `11.20.0`. Final checks: `npm run lint` **0**; `npm run typecheck` **0**; `npm test` **0**, **57 passed, 0 failed**; `npm run build` **0**, ten application routes statically generated; `npm audit --audit-level=low` **0**, zero vulnerabilities; `git diff --check` **0** with line-ending conversion warnings. `npm run check:launch` returned **1**, with **277 blocker lines** (previous Phase 06B report: 272). New stock records and the two unregistered supplied files contribute blockers; the earlier missing general-image blockers were replaced by rights and separate approval blockers. The exact-commit production-signalled `npm run build:release` without `TANGO_RELEASE_COMMIT` returned **1** with the expected authorization error. No blocker was bypassed.

Headless Google Chrome via Playwright checked 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px, plus viewport screenshots at 844 × 390 landscape and 1280 × 600 short desktop. At all nine standard widths: HTTP 200, all four selected general images decoded after scroll (initially below-fold images remained lazy), one stock disclosure, all five safety headings, keyboard-opened safety and FAQ disclosures, no horizontal overflow, no designation/control overlap, no browser page errors, no failed image requests, no external requests, no Gallery MP4 requests, and no rendered PADI logo. Browser storage and cookies were empty. All ten application routes returned HTTP 200.

At 1440px, browser resource timing recorded **526 KB initial resource transfer** and **622 KB after all four selected images were requested**; at 390px, **469 KB initially** and **546 KB after images**. These resource totals are separate from stored file sizes and do not include the HTML response in the reported resource sum. The hero contrast model decoded the chosen WebPs, applied the CSS crop and gradient across the full H1 and paragraph bounding rectangles, then computed the worst source pixel: 320px **5.09:1 H1 / 9.03:1 paragraph**; 390px **6.50:1 / 9.68:1**; desktop widths tested had **at least 7.81:1 / 11.52:1**. This is a conservative model for the current still assets, not a claim of complete WCAG conformance or coverage of future replacement imagery.

Focused regression in the same headless browser: Homepage retained one hero video and three Gallery preview photographs; Dive Packages retained three independent details disclosures and the first opened; Dive Site Explorer selected Rocky Reef, rendered the local geographical map and opened its fullscreen viewer; Gallery showed 12 initial tiles, 18 after Load more, three video tiles under Videos, and one sample video played in the fullscreen viewer before the viewer closed and the video element detached. No other browser engines, physical devices or assistive technologies were tested. Actual original instructor photo viewing and PADI logo placement remain untested because approved assets and permissions are absent.

### Screenshots and checkpoint preparation

Ignored screenshots are under `tmp/phase06b/screenshots/`: `refined-desktop-full-1440.png`, `refined-desktop-full-1920.png`, `refined-desktop-hero.png`, `refined-desktop-story.png`, `refined-desktop-instructor.png`, `refined-desktop-qualifications.png`, `refined-desktop-philosophy.png`, `refined-desktop-safety.png`, `refined-desktop-safety-expanded.png`, `refined-desktop-equipment.png`, `refined-mobile-full-390.png`, `refined-mobile-full-320.png`, `refined-mobile-instructor.png`, `refined-mobile-qualifications.png`, `refined-mobile-designation.png`, `refined-mobile-designation-viewport-320.png`, `refined-mobile-designation-viewport-390.png`, `refined-mobile-safety-expanded.png`, `refined-tablet-768.png` and `refined-mobile-landscape.png`. Browser details and contrast measurements are in ignored `tmp/phase06b/refinement-browser-results.json` and `hero-contrast.json`.

For a later reviewed checkpoint, stage explicit paths only:

```powershell
git add -- .gitignore .vercelignore AGENTS.md README.md docs/ARCHITECTURE.md docs/CONTENT_GUIDE.md docs/DESIGN_SYSTEM.md docs/LAUNCH_CHECKLIST.md docs/PROJECT_SPEC.md docs/ABOUT_SAFETY_MEDIA_SOURCES.md docs/PHASE_06B_QA.md src/app/about-safety/page.tsx src/app/globals.css src/config/media.mts src/content/launch-readiness.mts src/content/pages.mts src/content/records.mts src/types/content.ts src/components/about-safety/about-safety-page.tsx src/components/about-safety/instructor-photography.tsx src/content/about-safety-validation.mts src/content/about-safety.mts tests/content-approval.test.mts tests/about-safety.test.mts
git add -- public/media/about-safety/hero/about-hero.webp public/media/about-safety/hero/about-hero-mobile.webp public/media/about-safety/safety/preparation-01.webp public/media/about-safety/equipment/equipment.webp public/media/about-safety/instructor/.gitkeep public/media/about-safety/certifications/.gitkeep
git diff --cached --check
git diff --cached --name-status
```

Do not stage the ignored `portrait.jpeg`, `padi-logo.webp`, raw downloads, or `tmp/` artifacts. The populated hero and equipment directories no longer require their `.gitkeep` markers; leave them unstaged. No file was staged or committed during Phase 06B.1. Remaining client materials and rights decisions are intentionally deferred for production approval. No new dependency was added; the existing Sharp image-processing package was used for local derivatives. Decisions made without separate approval were the choice and crop of licensed illustrative stock images, Gallery story image selection, five-topic neutral wording, and page-local width correction; all are subject to visual and content review.

## Phase 06B.2 — instructor portrait integration (2026-12-23)

This section supersedes the earlier **missing portrait** and **portrait not rendered** status. Starting HEAD remained `f5079bc`; all Phase 06B and 06B.1 edits were preserved uncommitted. The user explicitly authorized displaying the supplied photograph in the restricted development preview, without granting public publication approval.

### Source, derivative and composition

The supplied `portrait.jpeg` was inspected: an upright 960 × 1280 JPEG (177,868 B) of the person identified by the client as R.M. Chamindu Madushanka, seated by the sea wearing sunglasses. Sharp reported no EXIF block, so no orientation correction was needed. The source moved unchanged from `public/media/about-safety/instructor/portrait.jpeg` to excluded `private/media-source/about-safety/instructor/portrait.jpeg`; SHA-256 before and after was `517596E66BCCC2A53761A23B3A903BFDFB9D263D0ED8751B1FD99243A3E8F257`. The source URL returned HTTP 404 in the local QA server after the move.

The registered public derivative `public/media/about-safety/instructor/portrait.webp` is 960 × 1280, **147,398 B**, a **17.13% reduction**. It was generated with the already installed Sharp encoder at WebP quality 82, auto orientation, no resizing, no retouching and no background replacement. Its SHA-256 is `5B9C209F95AB45A81FAD8AC172DB488BBA6A055A0A329A6E4D1878DB560C977C`. Sharp reported no EXIF/ICC block in the derivative. Visual comparison found natural facial detail and colour retained. The existing 3:4 portrait frame exactly matches the source ratio, so the CSS `object-fit: cover` causes no crop; the subject's head and face remain in frame at every checked width. No page-local layout adjustment was necessary.

The `instructor-portrait` Gallery media record now has `contentSource: "client-supplied"`, dimensions, inspected alt text and the existing **pending rights / draft content / draft media** statuses. The server page renders it for restricted QA; an authorized public build still requires approved content. The existing shared fullscreen viewer receives this one available photograph and none of the three missing supporting slots. Consequently it hides Previous and Next controls. The official PADI SVG remains absent and hidden, and the unapproved PADI WebP remains excluded from Git and Vercel. No credential or photo rights status was changed to verified.

### Actual verification

Node `v24.22.1`, npm `11.20.0`. `npm run lint` **exit 0**; `npm run typecheck` **0**; `npm test` **0, 57 passed / 0 failed**; `npm run build` **0**, with all ten routes statically generated; `npm audit --audit-level=low` **0**, zero vulnerabilities; `git diff --check` **0** with line-ending conversion warnings. `npm run check:launch` **exit 1** with **274 blocker lines**, down from 277 in 06B.1 because the unregistered public JPEG, missing registered portrait file and pending portrait alt description were resolved. Portrait rights, separate media approval, written content approval, credential checks, three absent supporting photographs, PADI logo authorization and other existing launch blockers remain. A production-signalled `npm run build:release` without `TANGO_RELEASE_COMMIT` exited **1** with the expected authorization error. The QA response retains `X-Robots-Tag: noindex, nofollow`; the public JPEG URL returned 404 and the WebP derivative 200. All ten routes returned HTTP 200.

Headless Google Chrome via Playwright tested 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px with reduced motion. At every width: the portrait decoded, its frame ratio was 0.75, all three supporting slots stayed placeholders, no horizontal overflow or PADI image appeared, and no failed or external requests or page errors occurred. The portrait opened as a native modal dialog; full image was contained; no arrows appeared; background scroll locked; Escape or the Close button dismissed it; focus and scroll position were restored. The mobile designation and back-to-top correction remained visually intact at 320px and 390px. No physical devices, other browser engines or assistive technologies were tested. Final publication-rights evidence and independently verified identity/credentials were not available for testing.

Ignored screenshots in `tmp/phase06b/screenshots/`: `instructor-portrait-desktop-1440.png`, `instructor-portrait-mobile-390.png`, `instructor-portrait-mobile-320.png`, `instructor-portrait-fullscreen-desktop.png`, `instructor-portrait-fullscreen-mobile.png`. Detailed measurements are in ignored `tmp/phase06b/portrait-browser-results.json`.

Changed for this targeted refinement: `src/content/about-safety.mts`, `src/types/content.ts`, `src/config/media.mts`, `tests/about-safety.test.mts`, `.gitignore`, `.vercelignore`, `AGENTS.md`, `README.md`, `docs/ARCHITECTURE.md`, `docs/CONTENT_GUIDE.md`, `docs/LAUNCH_CHECKLIST.md`, this report, `docs/ABOUT_SAFETY_MEDIA_SOURCES.md`, and the new WebP derivative. No dependency was added. Decisions within the authorization were relocating the source JPEG into the existing excluded private media area, choosing WebP quality 82 after visual comparison, and writing factual alt text from the inspected image. No files were staged, committed, pushed or deployed. Await final visual approval; do not begin Phase 06C.

## Phase 06B final development checkpoint — pre-commit verification (2026-12-23)

The final visual review approved all 16 About & Safety items and authorized one local development commit. Actual pre-commit HEAD is `f5079bc155f601103b818778e596175301f61f84`. The index was empty before staging. All pending tracked and untracked files were reconciled to Phase 06B, 06B.1 and 06B.2; there were no conflicting staged files. Three redundant empty directory markers in directories now containing media were removed from the untracked inventory. The sole required certification-directory marker remains.

Node `v24.22.1`, npm `11.20.0`: lint **exit 0**; typecheck **0**; tests **0, 57 passed / 0 failed**; build **0**, ten static routes; audit at low severity **0, zero vulnerabilities**; `git diff --check` **0** (line-ending warnings only). The working-copy launch check returned **1** with **274 legitimate blocker lines**. A production-signalled release build without an authorized exact commit returned **1**, rejecting the release. QA HTTP headers retained `X-Robots-Tag: noindex, nofollow`, and the QA sitemap remained empty. No release gate or approval status was relaxed.

Final headless Chrome regression at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px confirmed the hero, story, safety and equipment images decode after lazy loading; the portrait decodes without crop in its 3:4 frame; the designation and back-to-top control do not intersect; five safety disclosures and FAQs respond to keyboard input; the modal portrait is contained and closes by Escape or button with focus and scroll restoration; three absent supporting photos are excluded from the viewer; and no PADI artwork renders. No horizontal overflow, browser errors, failed image requests, external requests or Gallery MP4 requests were recorded on About & Safety. All ten routes returned HTTP 200. Focused regression confirmed Homepage media, package disclosures, the local Dive Site Explorer map and fullscreen viewer, Gallery filters, 12-to-18 Load more, photograph viewing and one actual sample-video playback with removal of its video element on close. The focused regression did not play all three Gallery videos; those were covered in earlier Phase 06A testing. Other browser engines, physical devices and assistive technologies were unavailable.

The source portrait remains excluded at `private/media-source/about-safety/instructor/portrait.jpeg` (960 × 1280, 177,868 B); the registered derivative is `public/media/about-safety/instructor/portrait.webp` (960 × 1280, 147,398 B), with no EXIF or ICC metadata. The five new public WebPs total **474,780 B**. Published use of the portrait, qualifications, stock imagery, page copy and PADI logo still requires the documented independent approvals. The stock licences permit local development use; person, property and trademark clearance for publication is pending. The confidential proposal, private source media, supplied unapproved PADI WebP, raw downloads, temporary tools, QA artifacts, build output, secrets and credentials are excluded by Git/Vercel rules or absent from the intended staging list. The unrelated `.vscode/settings.json` is already tracked in HEAD and has no Phase 06B diff.

The following explicit paths supersede the older staging example above; they include the Phase 06B.2 portrait derivative and omit redundant directory markers:

```powershell
git add -- .gitignore .vercelignore AGENTS.md README.md docs/ARCHITECTURE.md docs/CONTENT_GUIDE.md docs/DESIGN_SYSTEM.md docs/LAUNCH_CHECKLIST.md docs/PROJECT_SPEC.md docs/ABOUT_SAFETY_MEDIA_SOURCES.md docs/PHASE_06B_QA.md src/app/about-safety/page.tsx src/app/globals.css src/config/media.mts src/content/launch-readiness.mts src/content/pages.mts src/content/records.mts src/types/content.ts src/components/about-safety/about-safety-page.tsx src/components/about-safety/instructor-photography.tsx src/content/about-safety-validation.mts src/content/about-safety.mts tests/content-approval.test.mts tests/about-safety.test.mts
git add -- public/media/about-safety/hero/about-hero.webp public/media/about-safety/hero/about-hero-mobile.webp public/media/about-safety/safety/preparation-01.webp public/media/about-safety/equipment/equipment.webp public/media/about-safety/instructor/portrait.webp public/media/about-safety/certifications/.gitkeep
```

This is a development checkpoint only. Public production remains blocked pending the listed rights, credential, content, media and exact-commit approvals. No additional design change or dependency was introduced during the checkpoint review.
