# Launch checklist

## Phase 06B additions

- [ ] Verify Chamindu's identity, instructor credentials, current status and each listed qualification with private evidence.
- [ ] Obtain publication permission for each original instructor photograph and write inspected alt text.
- [ ] Obtain official PADI logo and written logo-use authorization before displaying it; keep instructor qualification distinct from business accreditation.
- [ ] Approve About & Safety business, safety, equipment and FAQ copy and its exact revision fingerprint.
- [ ] Approve every About & Safety media record and its separate byte-bound fingerprint.
- [ ] Review About & Safety stock-photo licences, source records and person/property/trademark permissions; replace illustrative imagery if needed and renew byte-bound approvals.
- [ ] Confirm the unchanged source `private/media-source/about-safety/instructor/portrait.jpeg` and unapproved `padi-logo.webp` are absent from deployment inputs; verify publication permission and separate media approval before publicly releasing the portrait derivative. Keep PADI branding hidden until written logo-use authorization.

## Content and permissions

- [ ] Replace all ten route placeholders. Record written approval and the matching revision fingerprint for each page and published record.
- [ ] Confirm the client-supplied logo, contacts, address, hours and directions. Keep unavailable information hidden.
- [ ] Check package details, supported prices and enquiry messages with the business.
- [ ] Verify site locations, depth, difficulty and restrictions with the business. Test the map and its list alternative.
- [ ] Check safety statements, instructor qualifications and permission for certification marks.
- [ ] Verify testimonials and permission to publish them. Clear media rights, captions, alt text and attribution.
- [ ] Obtain business approval for all four customer-facing legal pages.

## Privacy and third parties

- [ ] Document actual Vercel request logging, access, purpose, retention and processor arrangements. Phase 01 adds no application log of visitor details. Verify the deployed hosting settings before describing them publicly.
- [ ] Document user-initiated telephone, email, WhatsApp and social links. Review provider requests, attribution, terms and consent requirements before using maps or media embeds.
- [ ] Review applicable Sri Lankan privacy, consumer protection and copyright obligations with the appropriate reviewer. Align the four policies with actual operations and any deployed technology.
- [ ] Check the deployed site for unexpected scripts, cookies or third-party requests.
- [ ] Enable and test access protection before sharing a confidential preview. Check `noindex` on deliberately public previews, including the HTTP header. Crawling and indexing directives do not grant or deny access.
- [ ] Verify the proposal, private documents, environment credentials, certificates, logs, temporary files and generated artifacts are excluded. Git follows `.gitignore` and Vercel uploads use `.vercelignore`. These rules cannot sanitize public assets or remove previously committed or uploaded copies. Use a clean checkout and review deployment inputs. [Vercel file exclusions](https://vercel.com/docs/deployments/vercel-ignore)

## Release verification

- [ ] Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` on Node.js 24 LTS.
- [ ] Run `npm audit` with working registry access and review the lockfile licenses and any findings.
- [ ] Run `npm run check:launch` and resolve all publication blockers.
- [ ] Verify responsive layouts, keyboard access, media playback, all enquiry links and route accessibility.
- [ ] Confirm production canonical URLs, Open Graph URLs and sitemap entries against the approved route inventory. Preview robots rules should allow crawlers to read the indexing directives and previews should publish an empty sitemap.
- [ ] Verify Vercel's Git connection, Node.js 24.x setting, system environment variables and `npm run build:vercel` command. Verify the hosted production build rejects absent or nonmatching `TANGO_RELEASE_COMMIT`. Set that Production-only variable only when the matching Git revision is authorized. [Deployment setup](ARCHITECTURE.md#future-vercel-setup)

The development site has ten draft pages and populated demonstration catalogs for packages, dive sites and gallery media. Written content and media approval, remaining functional phases, hosted verification and explicit release authorization are required before going live.

## Phase 02 follow-up checks (not launch approval)

- [ ] Confirm rights and written approval for supplied logo/hero assets; dimensions and encoding are inventoried in CONTENT_GUIDE.md.
- [ ] Review logo clarity/proportions and colours with the actual logo at all target widths.
- [ ] Obtain written approvals for all five enforced siteAssets fingerprints; validate current bytes and paths.
- [ ] Review shared footer copy/contact details and final navigation as part of release revision approval.
- [ ] Recheck existing responsive playback after final media/content changes: poster fallback, single video download, autoplay failure, pause/resume and reduced motion.
- [ ] Verify contrast over actual photos/video and test screen readers, zoom and target browsers/devices.
- [ ] Re-run QA after supplied assets or final content change; Phase 02 checks are documented in PHASE_02_QA.md.

- [ ] Verify actual production inputs exclude public/brand/logo.png and /private/ source storage; unused background.mp4 was relocated privately in Phase 03, but old Git-history copies remain. The strict inventory gate must pass without bypasses.
- [ ] Review before/after Phase 02B brand screenshots and approve the visual correction.
- [ ] Verify Node 24 in a newly opened VS Code terminal using README instructions.
- [ ] Obtain the original proposal privately before claiming a new proposal audit.

Phase 02B local checks do not complete these launch approvals or hosted verification requirements.

## Phase 03 launch follow-up (not completed by local QA)

- [ ] Approve homepage visual composition and final photographs; review ignored tmp/phase03 screenshots.
- [ ] Replace illustrative package categories with verified offerings and approved catalog records.
- [ ] Approve homepage copy, metadata, featured selections, six FAQs and every selected photograph by current SHA-256 revision. The three Phase 06A.2 Gallery preview stock photos remain draft and require separate rights and media approval.
- [ ] Obtain permissions for genuine reviews/portraits if supplied; otherwise keep the public review section absent.
- [ ] Confirm the optional enquiry photo or retain the navy fallback.
- [ ] Re-test contrast, responsive crops and performance after final media/copy changes.
- [ ] Complete real-device Safari/Firefox and screen-reader review, actual browser zoom and hosted performance checks.
- [ ] Verify real deployment exclusions, private preview access protection and authorized release revision.
- [ ] Obtain the missing original proposal privately before a fresh proposal comparison.

Local nine-width Chrome checks, release-gate regression checks and Node 24 command results are recorded in PHASE_03_QA.md. They do not mark production publication or legal review complete.

## Phase 04 launch follow-up (open)

- [ ] Replace all three illustrative package records with verified offerings or remove any unavailable offering; confirm total versus actual underwater durations, dive count, locations, inclusions, exclusions, eligibility and certification terms.
- [ ] Confirm both independent prices, pricing unit and the policy/legality for local pricing; approve each current revision.
- [ ] Supply licensed hero/cover/additional package photos, factual alt text, and written media approvals. Inspect responsive crops.
- [ ] Approve `/dive-packages` copy and metadata and update homepage featured slugs if offerings change.
- [ ] Re-run package anchor, disclosure, WhatsApp and nine-width browser checks with final content and images.
- [ ] Verify real deployment inputs, private preview access protection, release Git revision, legal policies and the remaining Phase 03 blockers.

The current sample records deliberately fail the launch gate. Phase 04 local QA does not authorize publication.

## Phase 05 launch follow-up (open)

- [ ] Verify six real site names, coordinates, depth, difficulty, eligibility and restrictions with the business; replace fictional records and reapprove changed package relationships.
- [ ] Review and approve the locally hosted OSM derivative database, its ODbL obligations, attribution, metadata, source provenance and SHA-256 fingerprint. Review actual deployment inputs and keep the source replies private.
- [ ] Supply licensed site hero, cover, gallery, video, poster and caption files; update factual alt text and obtain byte-bound approvals.
- [ ] Test geographical map failure/recovery, keyboard and touch use, real media playback, Safari/Firefox, physical devices and assistive technology.
- [ ] Re-run `check:launch` in actual reviewed deployment inputs. The local dataset and demonstration content remain unapproved; the schematic is still the failure fallback.

## Phase 06A gallery launch follow-up (open)

- [ ] Review the 15 temporary stock photographs, two hero crops, three Pexels video clips and their derived posters against `GALLERY_MEDIA_SOURCES.md`; decide whether to seek written approval for illustrative use or replace them with original client media. Review person/property/trademark rights and any meaningful replacement audio; supply captions when required.
- [ ] Verify factual alt text, subject and location claims, person permissions, aspect ratios, crops, video accessibility and caption accuracy with the actual files.
- [ ] Record private rights evidence and written content and separate byte-bound media approvals for every selected hero and collection record. Re-fingerprint `/gallery` and each record after edits.
- [ ] Re-test contrast, responsive layout, hover, keyboard viewer, reduced motion and video playback on final approved media and supported browsers/devices. Current stock media is for development review; missing media still uses CSS fallbacks.
- [ ] Re-run the launch validator in reviewed deployment inputs. The current 20 gallery media records remain draft demonstrations with pending rights and intentionally block publication despite the 17 stock photo/hero WebP files, three video WebP posters and three MP4 clips.

## Phase 06C Contact launch checks

Phase 06C.1: Review Google's Share-generated Contact iframe URL, its exact destination pin, optional click-to-load behavior, actual Google request/storage behavior, privacy notice and draft legal wording. Obtain separate fingerprint-bound approval for the third-party integration. The Contact page must not preload Google. The Dive Site Explorer continues to require its own local map dataset approval. Unload map does not undo prior Google data transfer or storage.

Phase 06C.2 supersedes click-to-load. Confirm the Share-generated Satellite iframe pin and automatic lazy-load behavior; assess applicable consent requirements for visitors, including relevant Sri Lankan and targeted international requirements, before publication. Do not infer legal compliance from draft policy wording. Obtain renewed integration, location and legal approvals. Approve the Contact form copy, subject options, message template and direct/social destinations at their current fingerprints; confirm the form does not store or submit data to this site. Review platform icon brand-use guidance and the source notes in the design system. The Dive Site Explorer map remains separately approval-bound.

- [ ] Confirm the client-supplied Google Maps pin at 6.0189143, 80.7911624 is the actual Tango Divers business location. The redirect is coordinate-only and did not identify a named business, Place ID, address or operating hours. Obtain written location approval bound to the exact configuration fingerprint; do not infer ownership from the pin alone.
- [ ] Review both contact hero stock derivatives, Pexels licence, visible property/trademark implications and final publication rights; obtain separate content and byte-bound media approvals. Replace illustrative media if required.
- [ ] Approve Contact page copy and all four FAQ records. Verify telephone, email, social links and the WhatsApp message with the client. Confirm any future street address or hours separately before displaying them.
- [ ] Recheck local map ODbL attribution, dataset approval, no third-party map requests, map marker, directions link, keyboard/touch interaction, failure fallback and responsive contrast on final media. Keep preview noindex and exact-commit authorization active.
