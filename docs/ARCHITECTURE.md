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

Navigation and media references remain centralized. Brand, footer and route composition are Server Components; SiteHeader and HeroMedia are the required client boundaries. The responsive background video was activated by the explicit Phase 02 media follow-up, not by a complete Phase 03 homepage implementation. The ten route placeholders remain draft.

HeroMedia renders a responsive poster first, selects a single video using `(max-width: 767px)`, and attaches no video source initially under reduced motion. Selected video is muted, inline and looping; autoplay rejection retains the poster and Play control. Pause persists across resizing. A change to reduced motion pauses video and returns to the poster. Original filenames and video bytes are unchanged. Missing files are omitted server-side; restart/rebuild after asset changes.

Brand uses the 384px transparent logo.webp derivative, a separate Manrope wordmark, and a single accessible link name. Emblems render at 48px mobile, 60px desktop and 112px footer. The 88px header stays stable. Inter is used for interface/body text, Manrope for headings and branding.

## Brand/hero publication gate and public inventory

`src/content/site-assets.mts` projects the five required assets directly from `src/config/media.mts`. Each approval hashes its logical identifier, exact URL and SHA-256 of file bytes. The existing safe local-file fingerprint helper rejects traversal, missing files and paths resolving outside the allowed root. Missing/draft/verified assets, invalid approval references and stale fingerprints block release. Existing page/gallery fingerprints and exact Git revision authorization remain mandatory. QA can show drafts; it does not grant publication approval.

Both scripts/build.mts and the Next production-build configuration invoke the combined launch validator. After it passes, the public artifact can render the approved logo and hero; there is no conditional-rendering substitute for approval or access control.

The validator inventories **all** public files. Permitted paths are the required site assets, gallery source/poster/caption records, the two local fonts and their licences, and empty .gitkeep markers. Symbolic links and other files block release. The font/licence paths are reviewed technical assets, not business publication records. Keep credentials and confidential documents outside public regardless of this gate.

### Release-input procedure

1. Keep private approval evidence outside Git, public and deployment inputs. Use access protection for confidential previews; noindex is not access control.
2. Obtain written approvals for the exact page/record/site-asset fingerprints and the release Git revision.
3. Prepare reviewed deployment inputs containing only approved served media plus the documented technical assets. `.vercelignore` excludes retained `public/brand/logo.png` and `public/media/hero/background.mp4`, as well as existing private-document exclusions. These source masters remain untouched in the working copy.
4. Verify exclusions for the actual deployment mechanism. If a Git/hosting workflow still includes source masters, the inventory validator deliberately rejects the build. With user approval, prepare a separate clean release checkout/package that omits source masters from its public inputs, or relocate them to approved private storage before that release. Do not silently delete originals or bypass the validator.
5. Re-run check:launch in those actual inputs, then use the existing authorized build:vercel procedure. Never treat a successful local QA build as release authorization. Verify deployed URLs and access protection before sharing.

This phase did not prepare, publish or test hosted deployment inputs. The current local tree intentionally retains originals, so its launch check remains blocked in addition to all outstanding content approvals.
