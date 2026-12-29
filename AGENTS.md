# Working on Tango Divers

Read `README.md` and `docs/ARCHITECTURE.md` first. The site is Astro, static, on Cloudflare Workers, and every page is in English.

## Content

- Never invent prices, dive sites, depths, qualifications, reviews, statistics or safety promises. Unknown facts stay unknown in the text.
- New or changed records get `"confirmed": false`. Only the project owner may set `true`, after Tango Divers confirms.
- Do not show PADI or other certification marks without written permission. Do not present Tango Divers as a PADI centre.
- Stock media stays marked `"stock": true` and is listed in `docs/MEDIA_SOURCES.md`.
- Keep the client proposal, originals and credentials out of Git.

## Code

- Read content only through `src/lib/content.ts`, and build WhatsApp links only with `src/lib/whatsapp.ts`.
- Use the depth variables for colour. Keep text contrast at 4.5:1 or more.
- Prefer HTML and CSS to scripts, and existing code to new packages. Pages must work without JavaScript and with reduced motion.
- No analytics, trackers, third-party embeds, accounts or payments without approval.
- Run `npm run check`, `npm test` and `npm run build` before you commit.
