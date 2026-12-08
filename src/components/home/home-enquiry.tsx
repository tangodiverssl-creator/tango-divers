import { homepageContent } from "@/content/homepage.mts";
import { ActionLink } from "@/components/ui/action-link";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp.mts";
import { EditorialMedia } from "./editorial-media";

export function HomeEnquiry() {
  const content = homepageContent.enquiry;
  return <section className="home-section enquiry-section dark-section" aria-labelledby="enquiry-heading">
    {content.mediaSlug && <EditorialMedia mediaSlug={content.mediaSlug} className="enquiry-image" sizes="100vw" />}
    <div className="container"><h2 id="enquiry-heading">{content.heading}</h2><p>{content.description}</p><ActionLink href={buildWhatsAppEnquiryUrl()}>{content.linkLabel}</ActionLink></div>
  </section>;
}
