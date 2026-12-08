import { homepageContent } from "@/content/homepage.mts";
import { ActionLink } from "@/components/ui/action-link";
import { EditorialMedia } from "./editorial-media";

export function GalleryPreview() {
  const content = homepageContent.gallery;
  return <section className="home-section gallery-section container" aria-labelledby="gallery-heading">
    <div className="gallery-heading"><h2 id="gallery-heading">{content.heading}</h2><ActionLink variant="text" href="/gallery">{content.linkLabel}</ActionLink></div>
    <div className="gallery-composition">{content.mediaSlugs.map((slug) => <EditorialMedia mediaSlug={slug} key={slug} sizes="(max-width: 767px) 100vw, 40vw" />)}</div>
  </section>;
}
