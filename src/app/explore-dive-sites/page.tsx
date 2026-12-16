import { DiveSitesPage } from "@/components/dive-site-explorer/dive-sites-page";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("/explore-dive-sites");

export default function ExploreDiveSitesPage() {
  return <DiveSitesPage />;
}
