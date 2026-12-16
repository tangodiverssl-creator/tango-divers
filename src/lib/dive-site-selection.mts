import type { DiveSite } from "../types/content.ts";
import { buildWhatsAppEnquiryUrl } from "./whatsapp.mts";

export function resolveDiveSiteSelection(slug: string | null, sites: readonly DiveSite[]): string | null {
  if (!sites.length) return null;
  return sites.find((site) => site.slug === slug)?.slug ?? sites[0].slug;
}

export function buildDiveSiteAction(site: DiveSite): { href: string; label: string; isDraft: boolean } {
  if (site.demonstration || site.approval.status !== "approved" || site.coordinateStatus !== "verified" || !site.coordinates) {
    return { href: buildWhatsAppEnquiryUrl(), label: "Ask about diving in Tangalle", isDraft: true };
  }
  return { href: buildWhatsAppEnquiryUrl({ kind: "dive-site", diveSiteName: site.name }), label: "Enquire about this dive site", isDraft: false };
}
