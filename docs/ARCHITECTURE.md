# Architecture

## Structure

| Path | Responsibility |
| --- | --- |
| `src/app/` | App Router pages, root document, metadata routes and Tailwind CSS entry point. Each page composes server-rendered content. |
| `src/components/layout/` | Shared semantic page composition used by the Phase 01 routes. |
| `src/config/` | Public business data and the environment policy for release and indexing. |
| `src/content/` | Local page copy, the publication catalog and approval checks. |
| `src/types/` | Content contracts shared by authoring and presentation. |
| `src/lib/` | Shared metadata and WhatsApp utilities. |
| `tests/` | Focused tests using the Node.js test runner. |
| `scripts/` | Hosted build entry point, standalone launch check and content fingerprint command. |
| `public/media/` | Local review assets served at `/media/`; public releases require approval and inventory checks. |
| `docs/` | Scope, architecture, content workflow, design direction and launch review. |

Create feature directories when their first components are needed. Use `src/components/home/`, `dive-packages/`, `dive-site-explorer/` and `gallery/` under the same component root. Place genuinely shared presentation components in `src/components/ui/`. Keep feature hooks beside the feature that owns them and use `src/hooks/` for hooks shared across features. Keep layouts and content server-side by default. Place a future client boundary around the interactive map and media controls that require it.

The page registry supplies route copy and metadata, with local typed domain records in the publication catalog. Future content integrations can retain the same TypeScript contracts. Business details stay in configuration. Use Node.js 24 LTS as declared in `package.json` and `.nvmrc`. Portable modules executed by Next.js and Node use explicit `.mts` imports so Node can run the tests and release scripts without an added TypeScript loader.

## Build targets

| Mode | Command | Requirements | Indexing |
| --- | --- | --- | --- |
| Local development | `npm run dev` | Node.js 24 LTS | `noindex, nofollow`, no production canonical or Open Graph URL, empty sitemap |
| Local QA | `npm run build`, then `npm start` | Vercel and release signals unset | Same as development |
| Vercel preview | `npm run build:vercel` | `VERCEL=1`, `VERCEL_ENV=preview`, `VERCEL_TARGET_ENV=preview`, and `TANGO_RELEASE_COMMIT` unset | Same as development |
| Public release | `npm run build:vercel` or `npm run build:release` | `VERCEL=1`, both Vercel environment names equal to `production`, matching authorized commit, and passing content validation | Production canonical and Open Graph URLs, crawlable pages, approved sitemap |

Hosted builds reject missing or conflicting platform signals, unsupported targets and release authorization on previews. The production path checks content before invoking Next.js. The Next config checks the production build again and inlines the resulting indexing policy into the artifact. `NODE_ENV` may be unset before invoking the build or set to `production`. The release flag used internally by Next comes from configuration. Keep it out of environment files and Vercel settings.

### Future Vercel setup

1. Use a Git-connected Vercel project with the Next.js preset and Node.js 24.x. Enable **Automatically expose System Environment Variables**.
2. Keep the Build Command as `npm run build:vercel`, as set by `vercel.json`. Remove any conflicting dashboard override. Use the hosted command for Preview and Production.
3. After explicit release approval, set `TANGO_RELEASE_COMMIT` as a **Production-only** variable containing the reviewed revision's full lowercase 40-character Git SHA. It must match `VERCEL_GIT_COMMIT_SHA`. Leave the authorization unset until approval. An authorization for one commit cannot authorize another.
4. Use a fresh Git production build through this command and check the deployment logs. The safeguards depend on using this build path. Custom or prebuilt uploads and administrator changes to the project configuration require separate review. Hosted settings and the workflow still need to be verified on Vercel.

[Vercel Build Command](https://vercel.com/docs/builds/configure-a-build) · [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables)

### Preview privacy

`robots.txt` allows crawling so search engines can read the HTML and header directives in public previews. QA and preview omit production URLs and sitemap entries. Use Vercel Deployment Protection or equivalent access restrictions for confidential previews, and verify from an unauthenticated session before sharing. A crawler directive does not restrict access. [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

Next.js 16 runs ESLint and standalone type generation through separate commands. The Tailwind CSS v4 entry point uses the existing first-party Turbopack loader. [Next.js CLI](https://nextjs.org/docs/app/api-reference/cli/next)

## Phase 02B global shell and existing video

Navigation and media references remain centralized. Brand, footer and route composition are Server Components; SiteHeader and HeroMedia are the existing client boundaries. Responsive background video was activated by the explicit Phase 02 media follow-up. Phase 03 now composes the complete draft homepage; nine interior route placeholders remain unchanged apart from consistent telephone formatting.

HeroMedia renders a responsive poster first, selects a single video using `(max-width: 767px)`, and attaches no video source initially under reduced motion. Selected video is muted, inline and looping; autoplay rejection retains the poster and Play control. Pause persists across resizing. A change to reduced motion pauses video and returns to the poster. Original filenames and video bytes are unchanged. Missing files are omitted server-side; restart/rebuild after asset changes.

Brand uses the 384px transparent logo.webp derivative, a separate Manrope wordmark, and a single accessible link name. Emblems render at 48px mobile, 60px desktop and 112px footer. The 88px header stays stable. Inter is used for interface/body text, Manrope for headings and branding.

## Brand/hero publication gate and public inventory

`src/content/site-assets.mts` projects the five required assets directly from `src/config/media.mts`. Each approval hashes its logical identifier, exact URL and SHA-256 of file bytes. The existing safe local-file fingerprint helper rejects traversal, missing files and paths resolving outside the allowed root. Missing/draft/verified assets, invalid approval references and stale fingerprints block release. Existing page/gallery fingerprints and exact Git revision authorization remain mandatory. QA can show drafts; it does not grant publication approval.

Both scripts/build.mts and the Next production-build configuration invoke the combined launch validator. After it passes, the public artifact can render the approved logo and hero; there is no conditional-rendering substitute for approval or access control.

The validator inventories **all** public files. Permitted paths are the required site assets, gallery source/poster/caption records, the two local fonts and their licences, and empty .gitkeep markers. Symbolic links and other files block release. The font/licence paths are reviewed technical assets, not business publication records. Keep credentials and confidential documents outside public regardless of this gate.

### Release-input procedure

1. Keep private approval evidence outside Git, public and deployment inputs. Use access protection for confidential previews; noindex is not access control.
2. Obtain written approvals for the exact page/record/site-asset fingerprints and the release Git revision.
3. Prepare reviewed deployment inputs containing only approved served media plus the documented technical assets. `.vercelignore` excludes retained `public/brand/logo.png`, `/private/` and existing private documents. The unused original video now lives at private/media-source/hero/background.mp4, following explicit Phase 03 authorization and checksum verification. The obsolete public-video exclusion remains defense in depth against accidentally reintroducing that source master.
4. Verify exclusions for the actual deployment mechanism. If a Git/hosting workflow still includes source masters, the inventory validator deliberately rejects the build. With user approval, prepare a separate clean release checkout/package that omits source masters from its public inputs, or relocate them to approved private storage before that release. Do not silently delete originals or bypass the validator.
5. Re-run check:launch in those actual inputs, then use the existing authorized build:vercel procedure. Never treat a successful local QA build as release authorization. Verify deployed URLs and access protection before sharing.

This phase did not prepare, publish or test hosted deployment inputs. The current local public tree intentionally retains the source PNG, so its launch check remains blocked in addition to all outstanding content and media approvals.

## Phase 03 homepage architecture

`app/page.tsx` composes eight focused Server Components in components/home: HomeHero, HomeIntroduction, FeaturedDiveExperiences, DiveSitePreview, GalleryPreview, CustomerReviews, HomeFaq and HomeEnquiry. EditorialMedia resolves catalog photos server-side and renders stable CSS placeholders in QA when unavailable. No placeholder bitmap is served or silently approved. Real catalog images use next/image, responsive sizes and below-fold lazy loading. The hero continues using HeroBackground and HeroMedia, with eager responsive posters.

`content/homepage.mts` contains typed section copy and ordered featured slugs, attached to the root SitePage so the existing SHA-256 page fingerprint covers them. `homepage-validation.mts` requires selected packages/photos/FAQs to exist; the existing catalog gate independently checks their approval fingerprints and media bytes. Required homepage photos cannot silently degrade to placeholders in production. An optional enquiry image can be omitted in favor of navy. Phase 04 moved illustrative packages into `packages.mts`, the same records consumed by the homepage and packages page. Any catalog record marked demonstration blocks release even if its approval is otherwise valid.

Phase 06A.2 selects exactly three registered Gallery photographs in `homepageContent.gallery.mediaSlugs`, in display order. The Homepage keeps its existing editorial grid and reads paths, alt text, rights and approval state from `publicationRecords.galleryMedia`; it does not maintain duplicate image files or metadata. The root page fingerprint binds the selection and order, while each Gallery media fingerprint binds its metadata, rights and file bytes. The temporary-stock disclosure is conditional on an available selected stock photo. `EditorialMedia` checks server-side file presence; its small image-error client boundary retains the same framed fallback if an optimized request later fails. The unused `gallery-01` through `gallery-05` Homepage reservations were removed from `homepageMedia`.

Phase 06B adds `src/content/about-safety.mts` for page copy, draft FAQs, one client-supplied instructor record and reserved media records. `src/components/about-safety/about-safety-page.tsx` remains server-rendered; only instructor photograph interaction is a client island using the existing native fullscreen viewer. `src/content/about-safety-validation.mts` extends the fail-closed release gate with credential, rights, PADI logo-use, file and separate media approval checks. Page and instructor approval fingerprints bind copy, references and authorization status; gallery media approval fingerprints bind media bytes. The official logo is never rendered while authorization is pending.

Phase 06B.1 populates local desktop/mobile hero, safety and equipment WebPs as draft stock records. The business introduction references the existing `gallery-underwater-03` media record directly, without copying image bytes or metadata. `aboutSafetyPageContent` selects all five editorial media IDs, so changing a selection invalidates page approval; each selected record's rights metadata and file bytes remain separately approval-bound. A server-rendered stock disclosure appears only when available selected photography has temporary stock provenance. Reserved original instructor images still require inspection and permission. Unapproved supplied `portrait.jpeg` and `padi-logo.webp` are excluded from Git and Vercel; they are not presentation assets.

Phase 06B.2 moves the unchanged portrait JPEG to excluded `private/media-source/about-safety/instructor/` and registers a 960 × 1280 WebP derivative in the existing `instructor-portrait` media record. The record carries client-supplied source status, inspected alt text, pending rights and draft content/media approvals. The existing server-side `resolvePhoto` permits the derivative in restricted QA but requires approval in a public build; the shared viewer receives only this available photograph, so single-image navigation controls are absent. The three supporting originals and authorized PADI artwork remain pending.

## Phase 04 package architecture

`src/content/packages.mts` holds page copy and ordered typed draft packages. The `/dive-packages` SitePage includes the page copy in its approval fingerprint. `publicationRecords.divePackages` is the only package catalog; homepage previews select from it and link to stable `#slug` anchors. `PackagesPage` is server rendered; native `details` handles independent disclosures without a client bundle. `formatPackagePrice` uses `Intl.NumberFormat` and explicit USD identification. International and local values are stored independently; no exchange-rate computation or booking flow exists.

Reserved hero, cover and additional-photo paths are in `packageMedia`. Draft gallery records register these paths with the inventory gate. A real photo requires factual alt text, written approval and a gallery fingerprint that includes file bytes; the package fingerprint covers its media-slug selection and all pricing/content fields. The release validator checks price currency/value, durations, counts, display-order uniqueness, verified special locations, registered photo references and demonstration flags. Missing image files are never requested in QA; stable CSS placeholders render instead. Public builds must pass the release gate before they can render approved records. See `docs/PHASE_04_QA.md`.

## Phase 05 explorer architecture

`src/content/dive-sites.mts` supplies six typed demonstration records and page copy. `publicationRecords.diveSites` and draft gallery media are the single publication catalog. The page hero and closing section remain server rendered. A focused `SiteExplorer` client island owns the selected site, fallback schematic controls, photo index and user-triggered video; its modal presentation uses the shared native fullscreen viewer. A server-rendered `noscript` list keeps site descriptions available without JavaScript. Deep links use a validated `site` query parameter; unknown values fall back to the first record. Site records have no verified geographic coordinates.

## Phase 06A gallery architecture

`src/content/gallery.mts` defines the draft page copy, 15 illustrative photo records, three video records and two separate hero media records. They register in the existing `publicationRecords.galleryMedia` catalog; paths are centralized in `src/config/media.mts`. Temporary Unsplash photos and three silent Pexels sample videos now populate the local slots, with source and creator provenance in the records and `docs/GALLERY_MEDIA_SOURCES.md`. Stock licence review does not grant publication approval. The `/gallery` route is server rendered apart from `GalleryCollection`, a focused client island for category filters, initial 12 items, six-item pagination and viewer selection. Media presence is resolved server-side before rendering, so a missing source/poster still produces a stable labelled placeholder without failed requests. The hero uses static responsive local pictures and a contrast-safe dark fallback. A gallery-level stock disclosure is conditional on stock record provenance and file presence.

`FullscreenMediaViewer` extracts the native dialog, focus restoration, Escape/arrow navigation and scroll locking previously owned by the dive-site explorer. The gallery viewer uses the current filtered and loaded item order; only selected full media mounts, and video has `preload="none"` with native controls. The site explorer provides its original photo rendering to the same viewer. CSS supplies restrained hover and entry transitions, disabled under reduced motion.

`gallery-validation.mts` checks gallery selection integrity, unique IDs/display order, categories, dimensions, factual alt text, poster, relationships, rights evidence, media availability and separate SHA-256 media approval. The existing record/page fingerprint checks still cover written content, selected media and file bytes; the public inventory still rejects unregistered assets. Draft and demonstration records cannot pass production validation. See `docs/PHASE_06A_QA.md` and `docs/CONTENT_GUIDE.md`.

Phase 05B adds a dynamically loaded direct Leaflet component inside the existing `SiteExplorer` island. It fetches locally hosted, bounded OSM GeoJSON only when the explorer mounts; marker/list/detail selection remains one React state. The schematic remains the failure and no-JavaScript fallback. `src/config/local-map-data.mts` contains browser-safe file references; the Node-only `map-provider.mts` checks source, licence, attribution, geometry, offshore demonstration positions, required files and a SHA-256 dataset/configuration fingerprint. `site-assets.mts` registers only those reviewed public paths. Dataset approval remains draft, separate from client coordinate approval. The release gate still rejects demonstration sites, unverified/missing coordinates and missing media/related package references. No third-party tile, API, geolocation or tracking request is made at runtime. See `docs/MAP_DATA.md`, `docs/PHASE_05B_QA.md` and the historical `docs/PHASE_05_QA.md`.

FAQs are six draft catalog records, rendered with native details/summary. Testimonials remain optional; no approved records means no public section. Extended testimonial fields cover source, date, portrait and sourced rating; portrait relationships and safe HTTPS source URLs are validated. ReviewReader is a small client boundary only when multiple approved reviews exist, using manual buttons, a polite live region and no timer. Current preview has no fabricated review records or carousel controls.

The private source relocation preserves SHA-256 6760f733d531a2e58bd4ee710ea282db22f9607f441586e0b47db5d0fd417082. Git history still contains the original public copy; moving and ignoring it does not erase history. Do not rewrite history without explicit authorization.

## Phase 03B media state

`HeroMedia` is the sole client owner of video loading. Initial server HTML includes the responsive poster. After its decode, the client selects one video source by the 767px breakpoint. `canplay` requests playback and a first-frame callback reveals video; `waiting`, `stalled`, error and denied autoplay retain the poster. Source generation and event cleanup guard breakpoint changes. Reduced motion and supported data-saving preference omit the initial video request. The footer motion button communicates through a browser event without persistent storage or a state library. The global BackToTop client component observes scroll and footer visibility; it does not change route content or media approvals.

## Phase 06C Contact page

`src/content/contact.mts` owns draft page copy, form options/message text, four FAQ records and two stock hero media records. The route composes a server-rendered editorial page with small client islands for the WhatsApp form and Google Maps iframe. `src/config/business.mts` remains the sole source for telephone, email, social, WhatsApp and location information; `displayLocation` can include the province while the established short `location` stays stable in existing enquiry messages. The supplied Google Maps short link remains the visitor-initiated directions link. Its resolved destination pin and the Google Maps Share-generated Satellite embed URL are draft, with separate fingerprint-bound location and third-party integration approvals in `contact-validation.mts`. Phase 06C.2 supersedes click-to-load: the iframe loads automatically and lazily near the viewport. The Contact form validates locally, creates an encoded WhatsApp message and navigates only after a valid submit; it has no backend. Shared `SocialLinks` renders configured platform icons in Contact and footer. Contact does not request Leaflet or local GeoJSON. The Dive Site Explorer still uses the local OSM/Leaflet map and its independent dataset approval. Contact methods/social destinations, hero media, FAQs, draft legal copy and page content remain approval-bound. See [Contact media sources](CONTACT_MEDIA_SOURCES.md) and [Phase 06C QA](PHASE_06C_QA.md).
