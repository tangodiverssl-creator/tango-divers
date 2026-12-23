
# Tango Divers — Development Instructions

## Project identity

- Project: Tango Divers
- Location: Tangalle, Sri Lanka
- Domain: https://tangodivers.com
- Developer: 360 Technologies International (Pvt) Ltd.
- Website language: English
- Deployment platform: Vercel

## Project objective

Build a premium, cinematic, responsive scuba diving
website with a maintainable, scalable architecture.

The website must feel intentionally designed by an
experienced human designer, not generated from a
generic AI website template.

The approved website proposal is the primary source
of truth for project scope.

## Required website pages

1. Home
2. Dive Packages
3. Explore Dive Sites
4. Gallery
5. About & Safety
6. Contact

Prepare supporting legal routes for:

- Privacy Policy
- Terms & Conditions
- Cookie Policy
- Refund and Cancellation Policy

Legal content requires business approval before launch.

## Technology

- Next.js App Router
- TypeScript with strict type checking
- Tailwind CSS
- Node.js 24 LTS
- npm
- Git
- ESLint
- Vercel

Use Motion and Leaflet only when required.

Use stable, compatible dependency versions.
Avoid unnecessary third-party packages.

Prefer React Server Components by default.
Use Client Components only when interactivity requires
client-side execution.

## Architecture

- Follow a static-first architecture.
- Separate business content from UI components.
- Centralize business information and social links.
- Use typed content models.
- Use reusable components with clear responsibilities.
- Keep route components focused on page composition.
- Support future CMS or API integration without
  implementing those systems prematurely.
- Avoid premature abstractions and overengineering.
- Use local, replaceable media assets.
- Do not hardcode repeated business information.

## Visual identity

Use an ocean-inspired visual direction:

- Deep ocean navy
- Marine blue
- Tropical turquoise
- Clean whites
- Cinematic underwater photography
- Sophisticated modern typography
- Strong visual hierarchy
- Editorial compositions
- Purposeful negative space

Final colors must be aligned with the approved logo.

## Prohibited design patterns

Do not use:

- Cream backgrounds, black text and amber buttons
  as a generic visual theme.
- Arbitrary single-word italic serif accents.
- Tiny eyebrow labels above every heading.
- Repetitive three-step process sections.
- Cards for every content section.
- Repetitive generic icons.
- Random decorative UI elements.
- Identical paragraph lengths and structures.
- Identical layouts across different pages.
- Excessive gradients, glassmorphism or shadows.
- Unnecessary animations.
- Generic AI marketing copy.
- Fake statistics, reviews or trust badges.

Use cards only when they improve content organization.
Use icons only when they communicate useful information.

## Hero media

The homepage should support a full-screen cinematic
underwater ambient video.

The hero must include:

- Local replaceable video source.
- Optimized static poster fallback.
- Muted inline playback.
- Readable foreground text.
- Reduced-motion support.
- Accessible pause/play control when needed.
- Responsive media cropping.
- Performance-conscious loading.

Do not embed headings or buttons inside the video.

## Business information

Business name: Tango Divers
Location: Tangalle, Sri Lanka
WhatsApp: +94726534934
Telephone: +94726534934
Email: chamindumax770@gmail.com

Facebook:
https://www.facebook.com/share/1FG21vuqGQ/

Instagram:
https://www.instagram.com/chamindu.max.10?gwpx=MW8xZjZmN3JrNTdtYQ==

TikTok:
https://www.tiktok.com/@mr73154?_r=1&_t=ZS-9BjOF366Y4a

YouTube: Pending
Tripadvisor: Pending
Google Maps: Pending
Exact address: Pending
Business hours: Pending
Original logo: Supplied; publication approval pending

Do not invent missing business information.
Hide unavailable social links.

## WhatsApp enquiries

Use the official wa.me link format.

Package enquiries must include the selected package
name in a URL-encoded message.

Dive-site enquiries must include the selected dive-site
name in a URL-encoded message.

Use a centralized WhatsApp URL builder.

Do not transmit visitor information automatically.
The visitor must initiate the enquiry.

No automated booking or payment system is included.

## Dive-site explorer

Implement a responsive interactive coastal map.

Selecting a dive-site marker should display:

- Dive-site name.
- Approved description.
- Verified depth and difficulty, when available.
- Associated photographs and videos.
- Dive-site-specific WhatsApp enquiry.

Provide a keyboard-accessible list alternative.

Do not publish unverified dive-site coordinates,
depths, difficulty ratings or safety information.

Do not activate paid map services without approval.
Review map provider terms, attribution, privacy and
production usage restrictions.

## Temporary content

Use structured demonstration content during development.

Clearly distinguish:

- Draft content
- Verified content
- Approved content

Temporary media must be legally usable.

Never present demonstration reviews as real reviews.
Never invent instructor qualifications or certifications.
Never make unsupported safety guarantees.
Never invent business statistics.

Keep demonstration records out of production.

Production launch must require a content approval check.
Bind written approval to a revision fingerprint. Request
renewed approval when published fields or approved media
files change. Keep evidence in private project storage.

## Privacy and legal requirements

Use privacy-by-design principles.

Initially:

- No analytics.
- No advertising trackers.
- No customer accounts.
- No database.
- No website contact form.
- No unnecessary collection of personal information.

Document actual data processing, including hosting
logs and third-party requests where applicable.

Keep credentials, private documents and working files
out of Git and deployment inputs. Use deployment access
protection for confidential previews. Crawler directives
do not control access.

Use external social links instead of social feed embeds.

Review third-party maps and video embeds before loading.

Where consent is required, prevent non-essential
technologies from loading before consent.

Do not create a misleading or non-functional
cookie consent banner.

If forms are introduced later, implement appropriate
privacy notices, validation, security and consent.

Legal policies must reflect actual business operations.

Do not copy the developer-client agreement into the
public customer-facing Terms & Conditions.

Review applicable Sri Lankan privacy, consumer
protection and copyright requirements before launch.

Do not claim legal compliance without verification.

## Accessibility

Target WCAG 2.2 AA.

- Use semantic HTML.
- Maintain accessible color contrast.
- Provide meaningful image alt text.
- Use empty alt text for decorative images.
- Support keyboard navigation.
- Include visible focus indicators.
- Include a skip-to-content link.
- Use accessible navigation and mobile menus.
- Use clear button and link names.
- Maintain logical heading hierarchy.
- Support reduced-motion preferences.
- Provide accessible media controls.
- Provide alternatives to interactive maps.

## Coding standards and developer ethics

Use descriptive, domain-specific variable names.

Examples:

- approvedDiveSiteRecords
- featuredDivePackages
- selectedDiveSiteSlug
- businessWhatsAppNumber
- packageEnquiryUrl
- isMobileNavigationOpen

Avoid vague names such as data, item, temp, obj or x
when a more meaningful domain-specific name exists.

Do not create unnecessarily long variable names.

Write meaningful comments explaining non-obvious
business logic, architectural decisions, accessibility
requirements and technical constraints.

Do not comment obvious syntax.

- Avoid duplicated code.
- Avoid unnecessary global state.
- Avoid TypeScript any.
- Do not suppress errors to make builds pass.
- Do not expose secrets.
- Do not commit environment credentials.
- Validate external URLs and untrusted input.
- Respect existing work and file boundaries.
- Do not delete unrelated files.
- Review dependency licenses and security.
- Do not fabricate test results.

## SEO and performance

- Unique page titles and descriptions.
- Canonical URLs.
- Open Graph metadata.
- Sitemap and robots configuration.
- Semantic page structure.
- Verified structured data only.
- Optimized responsive images.
- Lazy loading where appropriate.
- Avoid unnecessary client-side JavaScript.
- Prevent layout shifts.
- Keep video and map loading performance-conscious.

Prevent development and preview content from being
indexed by search engines.
Allow crawling on intentionally public previews so
crawlers can read the noindex directives. Omit production
canonical URLs and sitemap entries from preview builds.

Use npm run build for local QA and npm run build:vercel
for hosted builds. A public release requires consistent
Vercel production signals, explicit authorization for its
Git revision and passing content checks. Use the release
procedure in docs/ARCHITECTURE.md before any deployment.

## Scope exclusions

Do not implement without explicit approval:

- Customer authentication.
- Online payments.
- Shopping carts.
- Automated bookings.
- Real-time availability calendars.
- Inventory management.
- Admin dashboards.
- CMS integration.
- Paid third-party services.
- Additional major functionality.

## Development workflow

Before implementing a task:

1. Inspect existing files and project instructions.
2. Identify dependencies and affected components.
3. Clarify material ambiguities before proceeding.
4. Implement only the approved phase.
5. Run relevant checks and tests.
6. Report actual results and remaining issues.

Do not automatically proceed to the next phase.

At the end of every task, report:

- Implementation summary.
- Files created or modified.
- Dependencies added.
- Commands executed.
- Test and build results.
- Known issues and blockers.
- Decisions made without explicit approval.
- Recommended next action.

Never claim successful implementation without
appropriate verification.

## Approved Phase 02 direction and boundaries

Use the cinematic hybrid direction, approved ocean palette, Manrope headings and Inter body/interface fonts. Preserve local font licences. Centralize media references in src/config/media.mts and navigation in src/config/navigation.mts. Exact user filenames: public/brand/logo.png and public/media/hero/background-desktop.mp4, background-mobile.mp4, background-poster.webp, background-poster-mobile.webp. Never rename, overwrite, delete or automatically transform supplied assets. File presence does not grant publication approval.

Phase 02 provides the global shell. Responsive background playback was explicitly activated during the Phase 02 media follow-up. Phase 02B refined contrast, brand presentation and asset approval safeguards. The subsequently authorized Phase 03 implements the complete draft homepage; it does not authorize Phase 04, complete interior pages or production publication. Preserve all Phase 01B release gates. See docs/DESIGN_SYSTEM.md and docs/CONTENT_GUIDE.md.

User follow-up authorizes connecting the supplied homepage background videos and posters for local/QA review. Preserve the supplied background-desktop.mp4 filename. Development milestone acceptance does not grant production publication approval.

## Phase 02B media and release requirements

Retain the original logo.png unchanged. The authorized logo.webp derivative is used for presentation with a separate Manrope wordmark. Required logo and hero publication approvals live in src/config/media.mts; generate siteAssets/<name> fingerprints using the existing content:fingerprint command. Byte or path changes invalidate approvals. Do not approve assets automatically.

Keep confidential media outside public/. Public release checks reject unregistered public files and symbolic links. The original logo.png remains preserved locally and excluded in .vercelignore. With explicit Phase 03 approval, the unused video moved to private/media-source/hero/background.mp4 with identical SHA-256; /private/ is excluded from Git and Vercel. Historical Git copies remain. Verify actual deployment inputs before release. Never bypass the inventory gate to deploy source masters. Obtain approval before moving or deleting other originals. Noindex and conditional rendering do not restrict direct asset access.

The original website proposal was found locally during Phase 05B review at `docs/Tango_Divers_Website_Proposal.pdf`. It is confidential, ignored by Git and excluded from Vercel inputs. Earlier phases used the recorded project scope while it was unavailable; do not treat its local presence as publication approval.

## Phase 03 homepage conventions

Homepage copy and featured selections live in src/content/homepage.mts and form part of the root page approval fingerprint. Selected packages, photos and FAQs must resolve to the existing publication catalog. Demo package records live in packages.mts and cannot be released, even if accidentally given an approval. CSS image placeholders are preview-only; never describe them as real photographs. Reserved replacement paths live in config/media.mts. Reviews are optional, genuine and separately approved; no reviews means no public review section. Native FAQ details/summary and the existing video controls remain accessible without animation. See docs/PHASE_03_QA.md for the historical Phase 03 scope.

## Phase 04 package page conventions

The authorized Phase 04 implements `/dive-packages` only. Three user-supplied illustrative package records now live in `src/content/packages.mts` and are registered in `publicationRecords.divePackages`; `homepage-drafts.mts` was removed to avoid duplicate names and descriptions. Homepage previews link to these records by stable package anchors. Draft prices, locations, durations and page copy require business verification and written approval before release. `demonstration: true` blocks publication even if a fingerprint is added accidentally. Package photo paths are centralized in `src/config/media.mts` and registered as draft gallery media; CSS placeholders are local QA only. The package page uses native details/summary, two independent currency values and package-specific centralized WhatsApp links. Do not begin Phase 05 from this work. See `docs/PHASE_04_QA.md`.

## Phase 05 explorer conventions

Phase 04B disclosure indicators were corrected in the same Phase 05 development checkpoint; see `docs/PHASE_04_QA.md`. Phase 05 adds six demonstration dive sites in `src/content/dive-sites.mts`. Phase 05B adds locally hosted OSM vector geography and separate, unverified offshore demonstration marker positions in `public/map-data/tangalle/metadata.json`. Do not copy those positions into verified dive-site records. `coordinateStatus: "unverified"` and `demonstration: true` still block release. The earlier local schematic remains the data-failure fallback. No external tiles load at runtime. The dataset requires source/licence review and byte-bound approval; client-confirmed site coordinates and privacy review remain pending. Site media paths remain draft gallery media. Missing media remains a labelled preview fallback. Use the general WhatsApp action for demonstrations and the name-specific builder only for approved sites. Preserve all prior release gates; see `docs/PHASE_05_QA.md`, `docs/PHASE_05B_QA.md` and `docs/MAP_DATA.md`.

## Phase 06A gallery conventions

The authorized Phase 06A develops `/gallery` only. `src/content/gallery.mts` owns 15 illustrative photo and three video records plus two separate hero media records; all remain draft demonstrations. Temporary, commercially licensed Unsplash WebP photographs fill the photo and hero slots. Phase 06A.1 adds three locally served, silent Pexels sample videos and derived WebP posters for development playback testing. Exact provenance is in `docs/GALLERY_MEDIA_SOURCES.md`. Rights review and content/media publication approval remain pending. The stock disclosure appears only while selected stock media is present. The page and records are fingerprinted by the existing release gate, and `gallery-validation.mts` additionally requires rights evidence, separate byte-bound media approval, valid gallery metadata and available files. Never infer approval from file presence. The shared native fullscreen viewer serves the gallery and existing dive-site explorer. No external gallery service or autoplay video is introduced. See `docs/PHASE_06A_QA.md`. Do not begin Phase 06B without instruction.

Phase 06A.2 connects the existing Homepage Gallery preview to exactly three selected `galleryMedia` photograph slugs in `homepageContent.gallery.mediaSlugs`. Reuse the Gallery records and files; do not create duplicate Homepage media records or copies. The root page fingerprint binds selection and order, while the selected records' content and separate media fingerprints bind descriptions, rights and bytes. A conditional stock disclosure accompanies available temporary photos. Missing images retain the established framed fallback. The obsolete `gallery-01` through `gallery-05` Homepage reservations were removed. Production approval remains pending; see `docs/PHASE_06A_QA.md`.

## Phase 06B About & Safety conventions

The authorized `/about-safety` draft contains one featured instructor: R.M. Chamindu Madushanka. His biography and qualifications in `src/content/about-safety.mts` are client-supplied draft claims, not independently verified credentials or publication approval. Present him solely as a diving instructor. Do not imply business ownership, PADI dive-centre accreditation, or guaranteed safety. The official PADI logo is reserved but hidden until the file and written logo-use authorization are supplied. Four original instructor photographs are reserved; use neutral fallbacks and inspect images before setting alt text. The shared fullscreen viewer receives only available, described photos. Release validation checks credentials, media rights, logo authorization, file presence and approval fingerprints. See `docs/PHASE_06B_QA.md` and `docs/ABOUT_SAFETY_MEDIA_SOURCES.md`. Do not begin Phase 06C without instruction.

Phase 06B.1 adds draft local stock photography for the About hero, safety and equipment, and reuses an existing Gallery photo for the business introduction. Keep the conditional illustrative-photo disclosure. These scenes do not establish actual Tango Divers people, equipment, premises or dive sites. The five safety topics remain neutral draft enquiry copy. The separately supplied `portrait.jpeg` and `padi-logo.webp` are unapproved source files excluded from Git and Vercel; preserve their bytes and do not render them as an instructor portrait or authorized PADI artwork. See the media source and Phase 06B QA documents for rights and verification blockers.

Phase 06B.2 supersedes the previous portrait-display restriction: the user authorized the supplied original JPEG for the **restricted development preview**. The original source is now retained unchanged under ignored `private/media-source/about-safety/instructor/portrait.jpeg`; the registered, metadata-stripped `public/media/about-safety/instructor/portrait.webp` derivative renders and opens in the shared fullscreen viewer. This does not grant production portrait rights, content approval, credential verification or media approval. Three supporting instructor photographs remain missing. The PADI logo remains hidden and unauthorized; do not infer business accreditation. See `docs/PHASE_06B_QA.md` and `docs/ABOUT_SAFETY_MEDIA_SOURCES.md`.
