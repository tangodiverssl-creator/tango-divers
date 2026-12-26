# Tango Divers design system

## Approved direction

Cinematic hybrid: immersive dark underwater homepage presentation, clean light editorial sections and selected dark photographic sections. Manrope headings and Inter body/interface text. Original logo only; gold stays primarily in the logo. Responsive video was activated during the Phase 02 media follow-up. Phase 03 supplies the complete draft homepage composition; imagery and copy still require publication approval.

## Tokens and typography

`src/app/globals.css` is the source of truth. Tailwind v4 uses its existing loader, CSS import and `@theme inline`; no legacy config is needed.

| Token family | Values and purpose |
| --- | --- |
| Base palette | Abyss Navy #041321; Deep Marine #08283F; Ocean Blue #075985; Tropical Cyan #22D3CE; Ocean White #F4F9FC; Marine Mist #A9BECF |
| Surfaces | `--surface-primary`, `--surface-secondary`, `--section-light`, `--section-dark` |
| Text | Navy primary; #38556A secondary on light; white and mist on dark |
| Interaction | Cyan with navy foreground; #73E5E1 hover, #16B6B2 active; ocean-blue links on light |
| Borders/focus | #7790A2 light borders, #416078 dark dividers; 3px blue focus on light, cyan on dark with 5px offset |
| Disabled | #D4E0E8 surface, #455E70 foreground; use native disabled buttons |
| Spacing | .25, .5, .75, 1, 1.5, 2, 3, 4rem; fluid section spacing 3.5?7.5rem |
| Layout | 90rem maximum container, fluid 1.25?5rem gutters, 65ch paragraphs, fixed 5.5rem header |
| Shape/motion | .25rem control radius; 160ms interaction, 240ms surface change; cubic-bezier(.2,0,.2,1); no transitions under reduced motion |
| Typography | Manrope 600 headings, 1.12 line-height, -.035em tracking; Inter body 1?1.125rem, 1.65 line-height; fluid h1 2.5?5.5rem, h2 1.75?3rem, h3 1.25?1.75rem |

Local Latin normal variable fonts use `next/font/local`, swap and adjusted fallback metrics. Only two WOFF2 files are shipped, without visitor or build-time Google Fonts requests. Manrope (200?800) comes from `@fontsource-variable/manrope@5.3.2`, Inter (100?900) from `@fontsource-variable/inter@5.3.1`. Each unmodified font has its package SIL OFL 1.1 `LICENSE` alongside it. Sources: https://fontsource.org/fonts/manrope/about and https://fontsource.org/fonts/inter/use. Files were extracted from the npm registry packages; no package dependency was added.

## Navigation and layout

Six destinations follow the approved order in `src/config/navigation.mts`. Desktop navigation starts at 1280px; below that a native modal dialog supplies mobile navigation, initial focus, inert background, explicit Tab cycling, Escape dismissal, focus restoration and body scroll locking. Selecting a link or resizing to desktop closes it. Active navigation uses `aria-current="page"` and a cyan underline.

The homepage header uses a transparent navy gradient (90% to 76% opacity), with a short fading extension below it, becoming solid navy after 48px of scroll. Interior headers are navy immediately. Fixed dimensions prevent header shifts. The desktop hero scrim protects the left content region and fades towards the right; mobile uses vertical protection. No rectangular copy panel remains. The draft notice has an opaque navy background and remains visible. Footer columns change at 768 and 1024px. Contact addresses wrap without overflow.

Shared UI is limited to ActionLink (primary/secondary/text variants), IconButton and Container. Links navigate; buttons act. Controls are 48px, primary links at least 44px high. Footer legal links retain draft labels. The server-rendered root layout passes the server Brand into the interactive header; the footer and route content remain Server Components.

## Accessibility review

Maintain WCAG 2.2 AA contrast, semantic landmarks, one page h1, visible focus, skip navigation and logical keyboard order. No animation is essential. Test 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px, including short viewports, zoom, menu dismissal and route changes. Phase 02B checks cover supplied media; final visual approval and cross-browser/assistive-technology review remain outstanding. Automated checks do not establish full WCAG conformance.

## Phase 02B brand and contrast

Use original artwork through the existing 384px transparent logo.webp derivative. Header emblem sizes: mobile 48px, desktop 60px; footer 112px. A separate uppercase Manrope wordmark supplies a readable business name. The image alt is empty and the enclosing link has one accessible name. Header height remains 88px. Mobile navigation links use Inter; footer section headings use Manrope.

Phase 02B contrast values are historical in PHASE_02_QA.md. Current Phase 03 desktop stops are navy .85 at 0%, .78 at 56%, .20 at 85%, .08 at 100%; mobile rises from .85 at the bottom to .78 at 80%, then .35 at the top. Text stays in the protected region. Using an intentionally weaker .70 navy text safeguard over pure white gives 6.66:1; .76 header protection gives white 8.32:1, cyan focus 4.74:1 and mist menu border 4.60:1. Opaque notice mist/navy is 9.78:1, CTA navy/cyan 10.07:1, playback icon white/navy 17.68:1. Browser-rendered white-background text checks at all nine widths were stronger. Sampling and analytical bounds do not establish full WCAG conformance; see PHASE_03_QA.md.

## Phase 03 compositions

The hero uses 92vh with 92svh enhancement and content-driven expansion on short screens. Heading size is clamp(2.75rem, 1.3rem + 4.8vw, 6.25rem), line-height 1.06, max 12ch; supporting copy is 39ch. Phase 03B removed the hero playback control and placed motion preference in the footer. No scroll indicator or entrance animation was necessary. Existing restrained hover/focus transitions honor reduced motion.

Introduction uses a portrait frame opposite text. Experiences use staggered unequal columns; explorer uses a dark split composition. Gallery uses configurable asymmetric frames and stacks with inset offsets on mobile. Reviews use one editorial quotation at a time with manual controls only for multiple genuine reviews. FAQ uses native disclosure markers and unclipped, wrapping answers. Final enquiry uses an expansive navy surface; an optional approved image receives a strong overlay. All missing-photo frames have stable aspect ratios and visible preview labels, with no failed image requests.

## Phase 03B motion controls

The hero has no visible playback button. The footer carries the accessible `Background motion` switch described below. The selected video remains behind the poster until a frame is presented; buffering restores the poster. Back-to-top is a 48px tropical-cyan/abyss-navy control fixed to the bottom-right with safe-area spacing. It appears after 600px, hides near the top and while the footer is visible, and respects reduced motion. Focus is moved to the main landmark before the button hides on activation.

The Phase 03B footer motion control is a small native button with switch semantics, one accessible name, `aria-checked`, and a 44px target. Desktop places it opposite copyright; mobile stacks it beneath copyright. The label uses 14px Inter/Mist. The track is 36 x 20px with a 14px thumb and 3px inset. Cyan/navy indicate enabled; muted slate-blue/white indicate disabled. The existing 160ms token controls track/thumb motion, disabled under reduced motion. It is visible only on the homepage with a video asset available. No visible On/Off copy appears beside it.

## Phase 04 packages composition

The interior page retains the solid navy navigation. Its static-image hero uses the existing deep marine surface, an image when supplied and a localized navy contrast overlay. Draft QA without a supplied photograph shows the solid ocean surface, with no broken image request. Package sections use a balanced image/text split and alternate columns at 768px and wider; DOM order stays image first for mobile reading and keyboard order. Cover frames are 4:3, with stable CSS placeholder art until verified photos are supplied. Cyan links/buttons, Manrope headings, Inter copy and existing focus tokens remain unchanged. There are no price cards, badges, decorative icons or new animation dependencies. Package anchors use the existing document `scroll-padding-top` to clear the fixed header. Pricing distinguishes the USD figure typographically and presents LKR directly below; both remain visible.

## Phase 05 explorer composition

The static interior hero uses the existing deep marine surface and contrast overlay. The explorer is a light editorial split with an approximately 58/42 map/detail ratio at 768px and wider; mobile stacks map, list, then details. The local geographical map uses pale blue ocean, muted land, restrained OSM roads and labels, and numbered navy/cyan markers with 44px targets. Its notice identifies all markers as illustrative. The earlier schematic remains a clearly labelled failure fallback. Photo placeholders retain 4:3 aspect ratio, and missing videos have no playback control. The Phase 05A fullscreen gallery uses a dark native modal dialog and existing focus tokens. All transitions follow reduced-motion preferences. The Phase 04B native details summary uses a decorative CSS plus/minus indicator and changes its text by open state.

## Phase 06A gallery composition

The interior gallery hero uses a compact 460–540px responsive range, left-aligned white copy, a cyan CTA and the existing navy contrast treatment. It currently displays responsive local stock WebP crops; a missing hero photo leaves the dark surface. The editorial grid uses three columns on wide screens, two on tablets and one below 600px; featured, wide and portrait spans vary its rhythm without changing DOM or keyboard order. Media slots retain dimensions before assets arrive. Fifteen temporary stock photographs and three locally served sample videos now occupy the collection slots. Each available video has a centered, always visible circular play affordance and a small duration label; the media itself loads only in the viewer after selection. The active category uses the ocean-blue underline and `aria-pressed`; the full gallery continues to use the accepted dark native viewer.

The separate Homepage Gallery preview retains its existing three-column stagger and mobile stack. It now draws a portrait diver photo, a wide diver-and-turtle photo and a reef-and-fish photo from the same Gallery catalog. Next Image uses responsive sizing inside the established fixed-ratio frames; a late image failure restores the existing placeholder surface. A small conditional stock-photography disclosure follows the composition. No new card styling or Gallery viewer was added to the Homepage.

Pointer hover scales a tile image or placeholder to 1.06 over 600ms, fades its overlay over 300ms and lifts the title by 7px over 300ms. The photo expand affordance fades over 250ms; the video play affordance stays visible and shifts subtly on hover. A pressed tile darkens briefly; the viewer backdrop enters over 300ms and selected media over 250ms. Motion media queries disable these effects when reduced motion is requested. Titles and play affordances remain visible on touch devices. Future replacement originals and video must be checked again.

## Phase 06B About & Safety composition

Use the existing navy, cyan and ocean-white tokens. The About hero is compact and static. The instructor layout uses a large portrait and editorial text columns on desktop, then portrait, copy, supporting photographs and teaching philosophy on mobile. Reserved images use stable dark frames. Native `details` disclosures retain visible focus and plus/minus indicators. Avoid profile cards, fabricated badges and decorative certification marks.

Phase 06B.1 adds distinct image-and-text and dark photographic compositions using local stock media. The hero has separate responsive crops and a navy contrast scrim. The story, safety and equipment images retain fixed aspect ratios and lazy loading below the fold. The instructor role receives a bounded text width through the tablet breakpoint so the fixed back-to-top control cannot cover its wording; the control itself remains global and unchanged. Qualifications remain a semantic list with small neutral markers, while the teaching philosophy and closing statement have separate hierarchy. Disable image hover transitions under reduced motion using the existing global motion rule.

The Phase 06C Contact page has a compact photographic coastal hero, native FAQ disclosures and a navy closing enquiry. Phase 06C.2 replaces the large WhatsApp panel with a 60/40 editorial form and direct-contact composition. Inputs have associated labels, visible focus and clear validation; the submit action uses tropical cyan. On mobile, controls and the submit action span the available width. The Contact map is a responsive Google Maps Satellite iframe with the native Google interface and attribution; its directions and privacy links remain outside the frame. The global footer retains its original three-column layout, logo, type and legal row, with only its standalone WhatsApp button removed and text social links replaced by a compact icon row.

The reusable `SocialLinks` component uses 20px monochrome Facebook, Instagram, TikTok and WhatsApp glyphs inside 44px links. Paths were sourced on 2026-12-23 from the corresponding SVG files in [Simple Icons](https://github.com/simple-icons/simple-icons/tree/develop/icons). Its [CC0 project licence](https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md) does not by itself settle individual logo or trademark rights; [Simple Icons' disclaimer](https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md) advises checking brand-specific rules. The source data points to [Facebook](https://about.meta.com/brand/resources/facebook/logo), [Instagram](https://about.meta.com/brand/resources/instagram) and [WhatsApp](https://about.meta.com/brand/resources/whatsapp/whatsapp-brand) brand resources; TikTok's source is listed as its platform. Brand-use review remains a launch check. Icons are inline and generate no runtime icon requests. Ocean White on navy, Ocean Blue on light surfaces and cyan interaction states follow the existing palette; the global reduced-motion rule removes transitions.
