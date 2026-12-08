import { homepageContent } from "@/content/homepage.mts";
import { ActionLink } from "@/components/ui/action-link";
import { EditorialMedia } from "./editorial-media";

export function HomeIntroduction() {
  const content = homepageContent.introduction;
  return <section id="introduction" className="home-section home-introduction container" aria-labelledby="introduction-heading">
    <EditorialMedia mediaSlug={content.mediaSlug} className="introduction-image" />
    <div className="introduction-copy"><h2 id="introduction-heading">{content.heading}</h2><p>{content.description}</p><ActionLink variant="text" href="/about-safety">{content.linkLabel}</ActionLink></div>
  </section>;
}
