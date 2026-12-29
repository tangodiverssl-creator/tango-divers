# Architecture

## Layers

```
src/content          records (JSON and Markdown)
src/content.config   one schema per record type, checked at build time
src/lib/content      the only code that reads records
src/components       interface pieces; src/components/home holds the scroll story
src/layouts          page shell, metadata and structured data
src/pages            one file per address
```

Components never import JSON. They ask `src/lib/content.ts`, so the source of the records can change without touching the interface.

## Design system

A section states its depth (`surface`, `shallows`, `drop-off`, `reef`, `deep`) and `global.css` supplies the colours. Components use only `--bg`, `--fg`, `--quiet`, `--line` and `--mark`, so they work at any depth.

Scroll effects are CSS scroll timelines. Browsers without them, and visitors who ask for less motion, get the same content without movement. Scripts are small and only enhance: links, map and photos work without them.

## Search engines and AI assistants

Every page is complete HTML with its own title, description and canonical address, plus schema.org records built from the page's own content. `/sitemap.xml`, `/robots.txt` and `/llms.txt` are generated. Preview builds carry `noindex` and an empty sitemap.

## Adding features later without downtime

Cloudflare serves each deployment as a complete version. A new version replaces the old one after it has uploaded, and `npx wrangler rollback` returns to the previous one. Test on the preview Worker first.

| Feature | Where it goes |
| --- | --- |
| Admin login, content and media editing | Add `@astrojs/cloudflare`. Put `/admin` in server-rendered pages. Store records in D1 and media in R2, then change the loaders in `content.config.ts`. Schemas and pages stay. |
| Booking management | A server route such as `/api/bookings` that receives the existing enquiry form's fields before WhatsApp opens. |
| Offers | A new `offers` collection and one component. |
| Customer reviews with approval | A `reviews` collection with an approved flag, read through `lib/content.ts`. |
| Online payment | A server route that creates the payment, and a webhook route that confirms it. |

Public pages stay static in every case, so a fault in a new feature does not take them down. None of this is built yet. Bookings, reviews or payments also need changes to the privacy and cookie policies.
