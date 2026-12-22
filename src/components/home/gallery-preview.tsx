import { existsSync } from "node:fs";
import { join } from "node:path";
import { homepageContent } from "@/content/homepage.mts";
import { publicationRecords } from "@/content/records.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import { hasIllustrativeHomepageGalleryPhotography } from "@/lib/homepage-gallery.mts";
import { ActionLink } from "@/components/ui/action-link";
import { EditorialMedia } from "./editorial-media";

export function GalleryPreview() {
  const content = homepageContent.gallery;
  const hasStockPhotography = hasIllustrativeHomepageGalleryPhotography(content.mediaSlugs, publicationRecords.galleryMedia,
    (source) => existsSync(join(process.cwd(), "public", source)), isPublicBuild());
  return <section className="home-section gallery-section container" aria-labelledby="gallery-heading">
    <div className="gallery-heading"><h2 id="gallery-heading">{content.heading}</h2><ActionLink variant="text" href="/gallery">{content.linkLabel}</ActionLink></div>
    <div className="gallery-composition">{content.mediaSlugs.map((slug) => <EditorialMedia mediaSlug={slug} key={slug} sizes="(max-width: 767px) 88vw, (max-width: 1199px) 31vw, 28vw" />)}</div>
    {hasStockPhotography && <p className="gallery-stock-disclosure">Illustrative underwater photography.</p>}
  </section>;
}
