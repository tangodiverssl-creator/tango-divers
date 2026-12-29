# Tango Divers

Website for Tango Divers, a diving centre in Tangalle, Sri Lanka. It presents dive packages, sites and safety information, and turns interest into WhatsApp enquiries.

Built with [Astro](https://docs.astro.build) as static pages, hosted on Cloudflare Workers.

## Work on it

Use Node 24.

```sh
npm install
npm run dev        # local site with live reload
npm run check      # type check
npm test           # WhatsApp message tests
npm run build      # preview build: draft labels on, search engines blocked
npm run preview    # serve the build as Cloudflare would
```

## Change content

All text, prices, sites and photos live in `src/content`. No code change is needed.

| To change | Edit |
| --- | --- |
| Phone, WhatsApp number, email, social links | `business.json` |
| Page titles, headings and introductions | `pages/*.json` |
| Packages and prices | `packages/*.json` (`null` price shows "Ask for price") |
| Dive sites and map positions | `sites/*.json` |
| Photos and clips | `gallery.json`, with files in `src/assets` |
| Questions and answers | `faqs.json` |
| Policies | `legal/*.md` |

## Publish

```sh
npx wrangler login
npm run deploy:preview      # separate test address
npm run deploy:production   # live site
```

A production build stops while any record has `"confirmed": false`. Set it to `true` only after Tango Divers has checked that record.

See [Architecture](docs/ARCHITECTURE.md) and [Media sources](docs/MEDIA_SOURCES.md).
Cloudflare deployed.
