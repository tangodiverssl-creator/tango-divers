# Tango Divers

The Phase 01B foundation for the Tango Divers website in Tangalle, Sri Lanka. The ten routes show development placeholders. A public release requires both authorization for the exact Git revision and current written content approvals.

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

The approved visual system now includes locally hosted Manrope and Inter, a responsive header, accessible modal mobile navigation and a shared footer. The homepage is a dark development placeholder; cinematic hero playback remains deferred. No new application dependencies were added. See [design system](docs/DESIGN_SYSTEM.md), [media conventions](docs/CONTENT_GUIDE.md#phase-02-media-layout) and [QA report](docs/PHASE_02_QA.md).

All five client logo/hero assets are currently missing. Text branding and a solid dark presentation avoid broken media requests. Add only files intended for public preview: everything under public/ is directly accessible, even if no component references it. Supply private review material outside public/.
