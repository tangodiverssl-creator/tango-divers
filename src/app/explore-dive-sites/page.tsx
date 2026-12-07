import { ContentPage } from "@/components/layout/content-page";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("/explore-dive-sites");

export default function ExploreDiveSitesPage() {
  return <ContentPage pathname="/explore-dive-sites" />;
}
