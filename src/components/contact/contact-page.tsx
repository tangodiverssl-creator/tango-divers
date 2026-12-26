import { existsSync } from "node:fs";
import { join } from "node:path";
import { getImageProps } from "next/image";
import { businessConfig } from "@/config/business.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import { contactPageContent } from "@/content/contact.mts";
import { publicationRecords } from "@/content/records.mts";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp.mts";
import { ActionLink } from "@/components/ui/action-link";
import { SocialLinks } from "@/components/ui/social-links";
import { ContactLocationMap } from "./contact-location-map";
import { WhatsAppEnquiryForm } from "./whatsapp-enquiry-form";

function availableHero(slug: string) {
  const media = publicationRecords.galleryMedia.find((record) => record.slug === slug && record.kind === "photo");
  return media && existsSync(join(process.cwd(), "public", media.source)) && (!isPublicBuild() || media.approval.status === "approved") ? media : null;
}

export function ContactPageContent() {
  const content = contactPageContent;
  const desktopHero = availableHero(content.heroDesktopSlug);
  const mobileHero = availableHero(content.heroMobileSlug);
  const desktopImage = desktopHero ? getImageProps({ src: desktopHero.source, alt: "", width: 1920, height: 1080, sizes: "100vw", priority: true }).props : null;
  const mobileImage = mobileHero ? getImageProps({ src: mobileHero.source, alt: "", width: 1080, height: 1440, sizes: "100vw", priority: true }).props : null;
  const contactFaqs = content.faqSlugs.flatMap((slug) => {
    const faq = publicationRecords.faqs.find((record) => record.slug === slug);
    return faq && (!isPublicBuild() || faq.approval.status === "approved") ? [faq] : [];
  });
  const directionsUrl = businessConfig.directionsUrl;
  const whatsappUrl = buildWhatsAppEnquiryUrl({ kind: "contact" });
  const hasStockHero = Boolean(desktopHero?.stockProvenance?.temporary || mobileHero?.stockProvenance?.temporary);

  return <>
    <section className="contact-hero dark-section" aria-labelledby="contact-heading">
      {(desktopImage || mobileImage) && <picture className="contact-hero-picture">{mobileImage && <source media="(max-width: 767px)" srcSet={mobileImage.srcSet} sizes="100vw" />}<img {...(desktopImage ?? mobileImage!)} alt="" className="contact-hero-image" /></picture>}
      <div className="container contact-hero-content"><h1 id="contact-heading">{content.heroHeading}</h1><p>{content.heroDescription}</p></div>
    </section>
    <section className="contact-intro container" aria-labelledby="contact-intro-heading">
      <div className="contact-intro-lead"><h2 id="contact-intro-heading">{content.introductionHeading}</h2><p>{content.introductionDescription}</p>{hasStockHero && <p className="contact-stock-disclosure">Illustrative coastal photography.</p>}</div>
      <div className="contact-methods">
        <WhatsAppEnquiryForm />
        <div className="contact-direct"><h3>Reach us directly.</h3><div><span>WhatsApp</span><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Start a conversation</a><p>{content.whatsappGuidance}</p></div><div><span>Telephone</span><a href={`tel:${businessConfig.telephone}`}>{businessConfig.telephoneDisplay}</a></div><div><span>Email</span><a href={`mailto:${businessConfig.email}`}>{businessConfig.email}</a></div><div><span>Location</span><p>{businessConfig.displayLocation}</p></div></div>
      </div>
    </section>
    <section className="contact-location-section" aria-labelledby="contact-map-heading"><div className="container">
      <div className="contact-map-intro"><div><h2 id="contact-map-heading">{content.mapHeading}</h2><p>{content.mapDescription}</p></div><div className="contact-map-action">{directionsUrl && <ActionLink href={directionsUrl} target="_blank" rel="noopener noreferrer">Get directions</ActionLink>}<p>{businessConfig.displayLocation}</p></div></div>
      <ContactLocationMap />
    </div></section>
    <section className="contact-social container" aria-labelledby="contact-social-heading"><h2 id="contact-social-heading">{content.socialHeading}</h2><SocialLinks tone="light" /></section>
    {contactFaqs.length > 0 && <section className="contact-faq container" aria-labelledby="contact-faq-heading"><h2 id="contact-faq-heading">{content.faqHeading}</h2><div className="about-disclosures">{contactFaqs.map((faq) => <details key={faq.slug}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div></section>}
    <section className="contact-final dark-section" aria-labelledby="contact-final-heading"><div className="container"><h2 id="contact-final-heading">{content.finalHeading}</h2><p>{content.finalDescription}</p><ActionLink href={whatsappUrl} target="_blank" rel="noopener noreferrer">Chat with Tango Divers</ActionLink></div></section>
  </>;
}
