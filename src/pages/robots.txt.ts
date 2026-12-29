import type { APIRoute } from "astro";
import { isPreview } from "../lib/content.ts";

// Preview pages carry a noindex tag. Crawlers must be allowed in to read it.
export const GET: APIRoute = ({ site }) =>
  new Response(["User-agent: *", "Allow: /", ...(isPreview ? [] : [`Sitemap: ${new URL("/sitemap.xml", site)}`]), ""].join("\n"));
