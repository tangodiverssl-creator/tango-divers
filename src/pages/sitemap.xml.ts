import type { APIRoute } from "astro";
import { getLegalPages, isPreview } from "../lib/content.ts";
import { primaryNavigation } from "../lib/navigation.ts";

export const GET: APIRoute = async ({ site }) => {
  const legalPaths = (await getLegalPages()).map(({ id }) => `/${id}`);
  const paths = isPreview ? [] : ["/", ...primaryNavigation.map(({ href }) => href), ...legalPaths];
  const urls = paths.map((path) => `<url><loc>${new URL(path, site)}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
