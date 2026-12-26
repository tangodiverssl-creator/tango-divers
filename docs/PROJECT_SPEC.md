# Tango Divers project specification

The approved website proposal and root [AGENTS.md](../AGENTS.md) define scope. The Phase 01 documentation records an earlier proposal review. A confidential proposal PDF is now present locally but remains ignored by Git and excluded from Vercel. This Phase 06B work uses the documented scope and the user's amendment; no fresh comparison with that PDF is claimed. Keep the agreement in private project storage and use this summary for day-to-day implementation.

## Approved requirements

| Route | Approved website scope |
| --- | --- |
| `/` | Underwater hero, enquiry links, featured packages, site and gallery previews, genuine reviews and FAQs where supplied. |
| `/dive-packages` | Client-supplied package details, media, duration, inclusions, eligibility and pricing when supplied. Each enquiry identifies the package. |
| `/explore-dive-sites` | Interactive coastal map with accessible list, verified site details, related photos and video, and an enquiry that identifies the site. |
| `/gallery` | Organized, rights-cleared diving photos and video previews. |
| `/about-safety` | Business, instructor, equipment and safety information supplied and verified by the client. |
| `/contact` | WhatsApp, phone and email, with approved address, hours, directions, social links and common questions when available. |

Phase 06B implements one featured instructor, R.M. Chamindu Madushanka, using client-supplied draft wording. This does not verify credentials, grant photo rights, authorize PADI logo use or approve publication. The business introduction, safety and equipment information and FAQs remain neutral drafts.

Prepare Privacy Policy, Terms & Conditions, Cookie Policy, and Refund and Cancellation Policy routes under the project instructions. Customer policies require separate review and approval. Certification marks require valid authorization. The proposal's illustrated site names, locations, depths and difficulty ratings require independent client verification before publication.

The website is in English and targets mobile, tablet and desktop with WCAG 2.2 AA as the accessibility target. It uses Next.js App Router, TypeScript, Tailwind CSS, npm and Vercel. Enquiries go directly to the business after the visitor initiates them. Commerce, accounts, automated booking, a CMS, contact forms, analytics, trackers and paid third-party services are outside Phase 01.

## Phase 01 audit and implementation

| Area | Finding and resolution |
| --- | --- |
| Framework | The installed Next.js version is 16.4.6 with React 19.3.0. The App Router and default Turbopack path are suitable. Optional Cache Components and Partial Prefetching were enabled by the starter and removed because the static pages have no runtime data needs. |
| Tailwind | The installed Tailwind CSS and official Turbopack loader are 4.3.3. The starter uses the CSS import and loader rule supported by that integration. The project needs no separate PostCSS or legacy Tailwind configuration for this setup. |
| TypeScript and lint | Strict checking, the App Router TypeScript plugin and the ESLint 9 flat config were present. Dedicated commands now generate route types, run TypeScript and invoke the ESLint CLI. |
| Starter application | The starter homepage, default icon and SVGs were removed. The baseline production build failed fetching Geist and Geist Mono from Google Fonts. Phase 01 uses the existing Tailwind system font stack. |
| Release safety | The starter lacked page-specific metadata, preview indexing controls, content approval checks and a private-document rule. Phase 01 adds all four. |
| Dependency review | Direct package licenses in the existing lockfile are MIT or Apache-2.0. The npm registry audit reported zero vulnerabilities during Phase 01. |

The plain placeholder layout, source directory conventions, system typography and proposed future component names are Phase 01 decisions. The visual composition, map provider, typography, final colors and media remain open for review.

## Phase 01B hardening

Node.js 24 LTS standardizes local development, type declarations and the intended Vercel runtime. The Next.js, React and Tailwind versions stay as initialized. The hosted build command requires consistent platform signals and exact Git revision authorization for production. Draft content remains available in local QA and preview with crawler-readable indexing directives and without production canonical URLs.

The approval gate verifies current content fingerprints, registered routes, required collection presence, media files and record relationships. The Git and Vercel exclusion rules cover the original private proposal and local credentials. Validate the actual hosted settings and access protection using the launch checklist before releasing. Phase 01B covers safeguards and baseline preparation, with visual design and final site features scheduled for later phases.

## Phase 02 scope and approved decisions

The user approved the cinematic hybrid direction: dark underwater hero, light editorial sections, selected dark photographic sections, transparent-to-navy homepage header, Manrope headings, Inter body/interface text, original logo and separate desktop/mobile videos. This supersedes the Phase 01 statement that those visual choices remain open.

Phase 02 implements media directories/references, local licensed fonts, semantic design tokens, global layout/navigation/footer and small shared controls. The original logo and all four hero assets are supplied. Responsive background playback was activated during the explicitly requested Phase 02 media follow-up. Phase 02B corrected contrast, brand presentation, typography and media publication validation. These accepted foundations are preserved in Phase 03. Technical acceptance does not authorize deployment or content publication.

## Authorized Phase 03 scope

Complete draft homepage: left-aligned cinematic hero, asymmetric introduction, two illustrative featured experiences, dark explorer preview, configurable five-frame gallery, optional genuine reviews, six accessible draft FAQs and final WhatsApp conversion. Preserve all ten existing routes and global navigation/footer. Do not implement full package pages, maps, a lightbox, booking, payments, forms, analytics or external embeds. Original proposal is absent; this phase follows recorded scope and the explicit homepage brief without claiming a new proposal review.

Photo placeholders are local CSS compositions, visibly labelled and not represented as real dives. All new publishable copy, selections and catalog media remain approval-bound. Original video relocation to private/media-source/hero/background.mp4 was explicitly authorized, checksum-verified and excluded from Git/Vercel. Active hero/brand files remain unchanged. Phase 04 requires a separate instruction. See PHASE_03_QA.md for actual checks and remaining launch blockers.

## Authorized Phase 04 scope

The Dive Packages route now has a static hero, introduction, three alternating illustrative package sections, native expandable details and general WhatsApp close. The user-provided sample names, prices, total experience durations and illustrative location labels are draft demonstration data, not verified Tango Divers offerings or continuous underwater times. Both independent currency values are displayed without an exchange-rate calculation. Homepage previews share these package records and link to their page anchors. Missing photographs use local QA placeholders. Package enquiries use the existing WhatsApp builder; no booking, payment, forms or new detail routes were introduced. Phase 05 maps and further interior pages remain outside scope. See `PHASE_04_QA.md`.

## Authorized Phase 05 scope

The dive-site route presents six clearly labelled demonstration locations through a light locally hosted geographical OSM vector map, accessible location list and synchronized detail/gallery interface. Phase 05B derives illustrative offshore positions from source coastline geometry; these are not verified dive sites or navigation guidance. The earlier schematic remains the data-failure fallback. Dataset approval and client-verified dive-site coordinates remain pending, so the release validator blocks publication. Demonstration enquiries lead to a general WhatsApp message; approved site records can use selected-name enquiries. No external map tiles, booking, payment, account, form or admin system was added. See `PHASE_05_QA.md`, `PHASE_05B_QA.md` and `MAP_DATA.md`.

## Authorized Phase 06A scope

The `/gallery` route now has a compact static hero, editorial mixed-size photo/video grid, seven category filters, 12 initially visible items, six-item load more and a reusable fullscreen native viewer. Fifteen photo slots and three video slots are illustrative, alongside two separate hero-image slots. Temporary locally served Unsplash photographs and three silent Pexels sample videos populate those slots. None represents an actual Tango Divers dive or holds publication approval. Copyright/person review, written approvals and any final original media remain open. The existing page and catalog fingerprints, inventory gate, preview noindex and exact-commit authorization remain in force. No external media service, CMS or autoplay gallery video was added. See `PHASE_06A_QA.md` and `GALLERY_MEDIA_SOURCES.md`.

Phase 06A.2 synchronizes the Homepage Gallery preview with exactly three registered Gallery photo records. The older five reserved Homepage photo slots are no longer active. This is a media-selection correction within the accepted Homepage design, not a new Gallery feature or publication approval.

Phase 06C adds a draft editorial Contact page with local coastal photography, centralized WhatsApp/phone/email/social methods, a client-link-derived Tangalle destination, visitor-initiated Google directions and four draft FAQs. Phase 06C.2 supersedes the earlier form-free and click-to-load decisions: the page now has a client-side WhatsApp message composer, shared social brand icons and a lazily automatic Google Maps Satellite embed. The Dive Site Explorer retains local OSM/Leaflet. The short Google link resolves to coordinates but not a named business listing; pin ownership, address and publication approval remain pending. The automatic third-party request and legal/consent review remain publication blockers. See `PHASE_06C_QA.md`.
