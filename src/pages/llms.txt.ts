// A plain-text summary for AI assistants, generated from the same records as the pages.
import type { APIRoute } from "astro";
import { getBusiness, getFaqs, getPackages, getPage, getSites } from "../lib/content.ts";
import { formatDepth, formatPrice } from "../lib/format.ts";
import { primaryNavigation } from "../lib/navigation.ts";
import { whatsappUrl, composeMessage } from "../lib/whatsapp.ts";

export const GET: APIRoute = async ({ site }) => {
  const [business, home, packages, sites, faqs] = await Promise.all([
    getBusiness(),
    getPage("home"),
    getPackages(),
    getSites(),
    getFaqs("home"),
  ]);
  const lines = [
    `# ${business.name}`,
    `> ${home.description}`,
    "## Contact",
    `- Location: ${business.locality}, ${business.region}, ${business.country}`,
    `- WhatsApp and phone: ${business.phoneDisplay} (${whatsappUrl(business.whatsapp, composeMessage())})`,
    `- Email: ${business.email}`,
    "## Dive packages",
    ...packages.map(({ data }) => {
      const prices = data.options.map((option) => `${option.name} ${formatPrice(option)}`).join(", ");
      return `- ${data.name} (${data.audience.toLowerCase()}): ${data.description} ${prices}. ${data.note ?? ""}`.trim();
    }),
    "## Dive sites",
    ...sites.map(({ data }) => `- ${data.name}: ${formatDepth(data)}, ${data.level} level.`),
    "## Questions",
    ...faqs.map(({ question, answer }) => `- ${question} ${answer}`),
    "## Pages",
    ...primaryNavigation.map(({ href, label }) => `- [${label}](${new URL(href, site)})`),
  ];
  return new Response(`${lines.join("\n")}\n`);
};
