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
| `public/media/` | Publication-approved local assets served at `/media/`. |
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

## Phase 02 global shell and media preparation

`src/config/navigation.mts` owns primary/legal navigation. `src/config/media.mts` owns the five exact media references and the future hero selection contract. `src/components/layout/` contains Brand, SiteHeader, SiteFooter and ContentPage; `src/components/ui/` contains Container, ActionLink and IconButton. Root layout and footer remain server-rendered; only SiteHeader requires a client boundary. Local fonts are optimized through next/font/local.

Brand checks file presence during server rendering and reserves a fixed contain-fit logo box; if missing it renders the business name. Supplied logos can appear in development/QA previews but are not published by the public-build branch. Restart/rebuild after adding assets. Before enabling a public logo, extend the approval catalog to bind brand bytes to written approval; do not infer approval from file presence. Hero assets are referenced only, with no video or poster requests in Phase 02. Existing page, record and media fingerprints, build authorization, metadata and private-file exclusions are unchanged.

Phase 03 plan: use the centralized 767px maximum mobile media query (independent of the 1280px navigation breakpoint). Render responsive posters first with picture/source and reserved dimensions. Check reduced-motion before attaching a video URL; choose exactly one source with matchMedia, avoiding two video elements or CSS-hidden downloads. Use muted, playsInline and loop; preload none until selected. Handle play() rejection by retaining the poster and a labelled play button. Provide pause/resume, preserve an explicit user pause across resize, and stop playback on reduced-motion changes. Avoid switching a playing video solely on resize unless required; do not download both variants initially. Review autoplay, network and accessibility behaviour with actual assets in Phase 03.
