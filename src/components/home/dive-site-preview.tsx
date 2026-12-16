import { homepageContent } from "@/content/homepage.mts";
import { ActionLink } from "@/components/ui/action-link";
import { EditorialMedia } from "./editorial-media";

export function DiveSitePreview() {
  const content = homepageContent.explorer;
  return <section className="home-section explorer-section dark-section" aria-labelledby="explorer-heading"><div className="container explorer-composition">
    <div className="explorer-copy"><h2 id="explorer-heading">{content.heading}</h2><p>{content.description}</p><ActionLink variant="secondary" href={content.featuredSiteSlug ? `/explore-dive-sites?site=${encodeURIComponent(content.featuredSiteSlug)}#explorer` : "/explore-dive-sites"}>{content.linkLabel}</ActionLink></div>
    <EditorialMedia mediaSlug={content.mediaSlug} className="explorer-image" />
  </div></section>;
}
