# Phase 02 design system

## Approved direction

Cinematic hybrid: immersive dark underwater homepage presentation, clean light editorial sections and selected dark photographic sections. Manrope headings and Inter body/interface text. Original logo only; gold stays primarily in the logo. Responsive video was activated during the Phase 02 media follow-up. Draft content remains; final homepage composition is deferred to Phase 03.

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

The homepage header uses a translucent 72% navy surface over the video, becoming solid navy after 48px of scroll. Interior headers are navy immediately. Fixed dimensions prevent header shifts. The 20% global navy overlay preserves light rays; a localized 76% navy hero-copy surface protects heading/supporting text. The draft notice has an opaque navy background and remains visible. Footer columns change at 768 and 1024px. Contact addresses wrap without overflow.

Shared UI is limited to ActionLink (primary/secondary/text variants), IconButton and Container. Links navigate; buttons act. Controls are 48px, primary links at least 44px high. Footer legal links retain draft labels. The server-rendered root layout passes the server Brand into the interactive header; the footer and route content remain Server Components.

## Accessibility review

Maintain WCAG 2.2 AA contrast, semantic landmarks, one page h1, visible focus, skip navigation and logical keyboard order. No animation is essential. Test 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px, including short viewports, zoom, menu dismissal and route changes. Phase 02B checks cover supplied media; final visual approval and cross-browser/assistive-technology review remain outstanding. Automated checks do not establish full WCAG conformance.

## Phase 02B brand and contrast

Use original artwork through the existing 384px transparent logo.webp derivative. Header emblem sizes: mobile 48px, desktop 60px; footer 112px. A separate uppercase Manrope wordmark supplies a readable business name. The image alt is empty and the enclosing link has one accessible name. Header height remains 88px. Mobile navigation links use Inter; footer section headings use Manrope.

The global hero overlay is rgba(4,19,33,.2), hero copy rgba(4,19,33,.76), header rgba(4,19,33,.72), and draft notice opaque #041321. This localized protection keeps the ocean visible. White-frame conservative contrast bounds: hero text 9.95:1; navigation 8.84:1; notice 9.78:1; cyan header focus 5.03:1; menu border 4.89:1. CTA navy-on-cyan is 10.07:1. Pause control text on navy is 17.68:1; its cyan focus outline is backed by a navy halo. These analytical bounds and frame samples do not establish complete WCAG conformance. See PHASE_02_QA.md for scope and limitations.
