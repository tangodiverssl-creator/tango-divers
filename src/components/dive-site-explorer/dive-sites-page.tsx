import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { publicationRecords } from "@/content/records.mts";
import { diveSitesPageContent } from "@/content/dive-sites.mts";
import { diveSiteMedia } from "@/config/media.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp.mts";
import { ActionLink } from "@/components/ui/action-link";
import { SiteExplorer, type SiteMediaSet } from "./site-explorer";

function isAvailable(source: string): boolean {
  return existsSync(join(process.cwd(), "public", source));
}

export function DiveSitesPage() {
  const sites = publicationRecords.diveSites.filter((site) => !isPublicBuild() || site.approval.status === "approved");
  const heroSource = diveSiteMedia.hero;
  const mediaBySite: Record<string, SiteMediaSet> = {};
  for (const site of sites) {
    const photos = site.mediaSlugs.map((slug) => {
      const media = publicationRecords.galleryMedia.find((record) => record.slug === slug && record.kind === "photo");
      return { slug, src: media && isAvailable(media.source) ? media.source : null, alt: media?.kind === "photo" ? media.alt : "" };
    });
    const video = publicationRecords.galleryMedia.find((record) => record.slug === site.videoMediaSlug && record.kind === "video");
    mediaBySite[site.slug] = { photos, video: video?.kind === "video" && video.poster && isAvailable(video.source) && isAvailable(video.poster)
      ? { src: video.source, poster: video.poster, captions: video.captions && isAvailable(video.captions) ? video.captions : null } : null };
  }
  return <>
    <section className="dive-sites-hero dark-section" aria-labelledby="dive-sites-heading">
      {isAvailable(heroSource) && <Image src={heroSource} alt="" fill sizes="100vw" priority className="dive-sites-hero-image" />}
      <div className="container dive-sites-hero-content"><h1 id="dive-sites-heading">{diveSitesPageContent.heroHeading}</h1><p>{diveSitesPageContent.heroDescription}</p><ActionLink href="#explorer">{diveSitesPageContent.heroAction}</ActionLink>{!isPublicBuild() && <p className="dive-sites-draft-note">Draft explorer · locations and positions are illustrative.</p>}</div>
    </section>
    <SiteExplorer sites={sites} mediaBySite={mediaBySite} />
    <noscript><section className="container site-noscript"><h2>Illustrative location list</h2>{sites.map((site) => <article key={site.slug}><h3>{site.name}</h3><p>{site.description}</p></article>)}</section></noscript>
    <section className="site-closing dark-section"><div className="container"><h2>{diveSitesPageContent.closingHeading}</h2><p>{diveSitesPageContent.closingDescription}</p><ActionLink href={buildWhatsAppEnquiryUrl()}>{diveSitesPageContent.closingAction}</ActionLink></div></section>
  </>;
}
