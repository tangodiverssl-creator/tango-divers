import { existsSync } from "node:fs";
import { join } from "node:path";
import { getImageProps } from "next/image";
import { GalleryCollection, type ResolvedGalleryItem } from "@/components/gallery/gallery-collection";
import { galleryPageContent } from "@/content/gallery.mts";
import { publicationRecords } from "@/content/records.mts";
import { galleryPageMedia } from "@/config/media.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp.mts";
import { ActionLink } from "@/components/ui/action-link";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("/gallery");

function hasLocalMedia(source: string | undefined): boolean {
  return Boolean(source && existsSync(join(process.cwd(), "public", source)));
}

export default function GalleryPage() {
  const desktopHero = hasLocalMedia(galleryPageMedia.heroDesktop) ? galleryPageMedia.heroDesktop : null;
  const mobileHero = hasLocalMedia(galleryPageMedia.heroMobile) ? galleryPageMedia.heroMobile : null;
  const desktopImage = desktopHero ? getImageProps({ src: desktopHero, alt: "", width: 1920, height: 1080, sizes: "100vw", priority: true }).props : null;
  const mobileImage = mobileHero ? getImageProps({ src: mobileHero, alt: "", width: 1080, height: 1440, sizes: "100vw", priority: true }).props : null;
  const galleryItems: ResolvedGalleryItem[] = galleryPageContent.mediaSlugs.flatMap((slug) => {
    const media = publicationRecords.galleryMedia.find((record) => record.slug === slug);
    if (!media || (isPublicBuild() && media.approval.status !== "approved")) return [];
    return [{ media, sourceAvailable: hasLocalMedia(media.source), posterAvailable: media.kind === "video" && hasLocalMedia(media.poster), captionsAvailable: media.kind === "video" && hasLocalMedia(media.captions) }];
  });
  const selectedGallerySlugs = new Set<string>([...galleryPageContent.mediaSlugs, galleryPageContent.heroDesktopSlug, galleryPageContent.heroMobileSlug]);
  const hasVisibleStockMedia = publicationRecords.galleryMedia.some((media) =>
    media.stockProvenance?.temporary &&
    selectedGallerySlugs.has(media.slug) &&
    hasLocalMedia(media.source) && (media.kind === "photo" || hasLocalMedia(media.poster)));

  return <>
    <section className="gallery-hero dark-section" aria-labelledby="gallery-page-heading">
      {(desktopImage || mobileImage) && <picture className="gallery-hero-picture">{mobileImage && <source media="(max-width: 767px)" srcSet={mobileImage.srcSet} sizes="100vw" />}<img {...(desktopImage ?? mobileImage!)} alt="" className="gallery-hero-image" /></picture>}
      <div className="container gallery-hero-content"><h1 id="gallery-page-heading">{galleryPageContent.heroHeading}</h1><p>{galleryPageContent.heroDescription}</p><ActionLink href="#gallery-media">{galleryPageContent.heroAction}</ActionLink></div>
    </section>
    <section className="gallery-introduction container" aria-labelledby="gallery-intro-heading"><h2 id="gallery-intro-heading">{galleryPageContent.introductionHeading}</h2><div><p>{galleryPageContent.introductionDescription}</p>{hasVisibleStockMedia && <p className="gallery-stock-disclosure">{galleryPageContent.stockDisclosure}</p>}</div></section>
    <GalleryCollection items={galleryItems} />
    <section className="gallery-enquiry dark-section"><div className="container"><h2>{galleryPageContent.finalHeading}</h2><p>{galleryPageContent.finalDescription}</p><div className="gallery-enquiry-actions"><ActionLink href={buildWhatsAppEnquiryUrl()}>Enquire on WhatsApp</ActionLink><ActionLink variant="secondary" href="/dive-packages">Explore dive packages</ActionLink></div></div></section>
  </>;
}
