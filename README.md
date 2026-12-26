# Tango Divers

The Tango Divers development site for Tangalle, Sri Lanka includes the cinematic homepage, dive packages, a local geographical dive-site explorer and a draft editorial gallery. Other interior routes retain their draft foundations. A public release requires authorization for the exact Git revision and current written content, rights and media approvals.

## Run locally

Use the latest supported patch of **Node.js 24 LTS** and its bundled npm. With a version manager that reads `.nvmrc`, run `nvm install` and `nvm use` in the project. On Windows, install or select a Node.js 24.x release and open a new shell. Run `node --version` and confirm it starts with `v24.`. Use `npm.cmd` if PowerShell blocks `npm.ps1`. [Node.js releases](https://nodejs.org/en/about/previous-releases)

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Review the pages directly at `/`, `/dive-packages`, `/explore-dive-sites`, `/gallery`, `/about-safety` and `/contact`. The draft legal routes are `/privacy-policy`, `/terms-and-conditions`, `/cookie-policy` and `/refund-policy`.

## Verify and review the build

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

The optimized local build is suitable for QA. Open `/contact` to review enquiry links. In development, QA and preview, `/robots.txt` allows crawlers to read `noindex, nofollow` from HTML and the `X-Robots-Tag` header. The sitemap is empty and pages omit production canonical and Open Graph URLs.

Run `npm run check:launch` to see publication blockers. Use `npm run content:fingerprint -- /contact` to compute the revision fingerprint for that page when preparing approval evidence.

## Hosted builds and private files

`npm run build:vercel` is the configured Vercel build command. It requires consistent platform signals and selects preview or release. `npm run build:release` explicitly requests the same public release path. Production requires `TANGO_RELEASE_COMMIT` to match the deployed Git commit and the content gate to pass. See the [deployment matrix and future setup](docs/ARCHITECTURE.md).

Use deployment access protection before sharing a confidential preview. The indexing directives govern crawler behavior, and preview URLs with those directives can still be visited by anyone with access. Keep private evidence and credentials out of `public/`. Verify exclusions before uploading files. See the [launch checklist](docs/LAUNCH_CHECKLIST.md).

## Project documentation

- [Project scope and Phase 01 audit](docs/PROJECT_SPEC.md)
- [Application structure and deployment behavior](docs/ARCHITECTURE.md)
- [Business information, content and media updates](docs/CONTENT_GUIDE.md)
- [Visual and accessibility direction](docs/DESIGN_SYSTEM.md)
- [Launch checklist](docs/LAUNCH_CHECKLIST.md)

## Phase 02 global shell

The approved visual system includes locally hosted Manrope and Inter, a responsive header, accessible modal mobile navigation and a shared footer. Phase 03 adds a left-aligned cinematic hero, introduction, featured experiences, explorer and gallery previews, optional customer stories, FAQs and a final WhatsApp enquiry. The accepted responsive video logic remains; smooth scrims replace the old rectangular panel. No application dependencies were added. See [design system](docs/DESIGN_SYSTEM.md), [content replacement](docs/CONTENT_GUIDE.md) and [Phase 03 QA](docs/PHASE_03_QA.md). The original proposal was unavailable during Phase 03; it was later found in ignored private project documents.

The original logo and all four hero assets are supplied; logo.webp is the presentation derivative. Missing media is omitted without broken requests. Add only files intended for public preview: everything under public/ is directly accessible, even if no component references it. Supply private review material outside public/.

## Select Node 24 in VS Code on this Windows machine

The machine default was Node 26.13.1. QA uses the existing Node 24.22.1 installation at `C:\Users\sachi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin`. No machine-wide runtime or VS Code settings were changed by Phase 02B.

For the current PowerShell terminal:

```powershell
$env:Path = 'C:\Users\sachi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;' + $env:Path
node --version
npm.cmd --version
(Get-Command node).Source
```

To make Node 24 the normal VS Code integrated-terminal choice, open **Preferences: Open User Settings (JSON)** and merge the following setting, preserving existing terminal environment entries:

```json
{
  "terminal.integrated.env.windows": {
    "Path": "C:\\Users\\sachi\\.cache\\codex-runtimes\\codex-primary-runtime\\dependencies\\node\\bin;${env:Path}"
  }
}
```

Close existing integrated terminals and create a new terminal. Run the three verification commands again; require `v24.` and the intended node.exe path. A shell profile or version manager can override PATH, so fix its selection if verification still shows Node 26. This cache path can change when the runtime is updated; a developer-managed Node 24 installation is preferable long-term. Installing or replacing system software requires separate authorization. Do not claim the default is corrected until a newly opened terminal verifies it.

## Publication media

`npm.cmd run content:fingerprint -- siteAssets/logo` produces a fingerprint, not an approval. Repeat for desktopVideo, mobileVideo, desktopPoster and mobilePoster, and obtain written approval. `npm.cmd run check:launch` currently rejects draft assets/pages and retained source masters in public/. See the release-input procedure in ARCHITECTURE.md. The original proposal is absent; no fresh review is claimed.

## Phase 04 package page

`/dive-packages` now renders three clearly labelled illustrative records from `src/content/packages.mts`. The homepage previews share these records. Add verified offerings and actual photography through the catalog and fingerprint workflow in `docs/CONTENT_GUIDE.md`; current sample prices, locations and durations must not be treated as confirmed. The hero and package media replacement paths are in `src/config/media.mts`. Missing files use local QA fallbacks. Run the Node 24 checks and consult `docs/PHASE_04_QA.md` before proposing a checkpoint. No public release is authorized.

## Phase 05 dive-site explorer

`/explore-dive-sites` now has a responsive local OSM vector map of Tangalle, synchronized markers/list/detail selection, draft media gallery and general enquiry fallback. The six offshore marker positions are illustrative and separate from the still-unverified dive-site records. The earlier schematic remains available if local map data fails. No external map tiles, provider cookies or map API keys load. See `docs/MAP_DATA.md` and `docs/PHASE_05B_QA.md` for data, licensing and release blockers.

`/gallery` uses 15 locally served temporary stock WebP photographs, two hero crops and three silent Pexels sample videos with local posters. Source pages, creators and licence review are in [gallery media sources](docs/GALLERY_MEDIA_SOURCES.md). The stock scenes are illustrative and all content/media approvals remain draft. See [Phase 06A QA](docs/PHASE_06A_QA.md).

The Homepage Gallery preview now reuses three selected photograph records from that same catalog. Their order is configured in `src/content/homepage.mts`; replacement files, alt text and rights remain in the existing Gallery records. Missing images retain the framed fallback. See the Phase 06A.2 section of the QA report.

`/about-safety` now has a draft editorial page with one client-supplied instructor profile, neutral business and safety copy, native disclosures and a WhatsApp enquiry. Original instructor photography and authorized PADI logo are still missing. Credentials, media rights and all page content require verification and publication approval; see [Phase 06B QA](docs/PHASE_06B_QA.md).

Phase 06B.1 adds local illustrative stock photography to the responsive hero, safety and equipment compositions and reuses a registered Gallery image for the introduction. All imagery and copy remain draft; the supplied unapproved portrait JPEG and PADI WebP are excluded from repository and deployment inputs. See [About & Safety media sources](docs/ABOUT_SAFETY_MEDIA_SOURCES.md).

Phase 06B.2 displays a WebP derivative of the client-supplied instructor portrait in the restricted development preview and shared fullscreen viewer. The unchanged JPEG is retained under ignored `private/`; portrait publication permission and media approval remain pending. The three supporting instructor images and authorized PADI logo remain unavailable.

https://tango-divers.netlify.app/
