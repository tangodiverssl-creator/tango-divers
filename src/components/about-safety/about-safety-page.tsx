import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { getImageProps } from "next/image";
import { aboutSafetyPageContent, featuredInstructor } from "@/content/about-safety.mts";
import { publicationRecords } from "@/content/records.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import { businessConfig } from "@/config/business.mts";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp.mts";
import { ActionLink } from "@/components/ui/action-link";
import { InstructorPhotography, type InstructorPhotoSlot } from "./instructor-photography";

function resolvePhoto(slug: string, label: string): InstructorPhotoSlot {
  const media = publicationRecords.galleryMedia.find((record) => record.slug === slug && record.kind === "photo");
  // An uninspected original cannot be given truthful alt text. Keep its reserved frame until described.
  const canRender = media?.kind === "photo" && !/pending/i.test(media.alt) && existsSync(join(process.cwd(), "public", media.source)) && (!isPublicBuild() || media.approval.status === "approved");
  return { slug, label, source: canRender ? media.source : null, alt: media?.kind === "photo" ? media.alt : "" };
}

function availableEditorialPhoto(slug: string): string | null {
  const media = publicationRecords.galleryMedia.find((record) => record.slug === slug);
  return media?.kind === "photo" && existsSync(join(process.cwd(), "public", media.source)) && (!isPublicBuild() || media.approval.status === "approved") ? media.source : null;
}

function isIllustrativeStock(slug: string): boolean {
  return Boolean(publicationRecords.galleryMedia.find((record) => record.slug === slug)?.stockProvenance?.temporary);
}

function authorizedPadiLogo(slug: string | undefined, trademarkAuthorization: "pending" | "verified"): string | null {
  if (!slug || trademarkAuthorization !== "verified") return null;
  const media = publicationRecords.galleryMedia.find((record) => record.slug === slug);
  return media?.kind === "photo" && media.source.endsWith(".svg") && media.approval.status === "approved" &&
    media.mediaApproval?.status === "approved" && media.rights?.status === "verified" &&
    existsSync(join(process.cwd(), "public", media.source)) ? media.source : null;
}

export function AboutSafetyPageContent() {
  const content = aboutSafetyPageContent;
  const instructor = publicationRecords.instructors.find((record) => record.id === content.instructorId) ?? featuredInstructor;
  const desktopHero = availableEditorialPhoto(content.heroMediaSlug);
  const mobileHero = availableEditorialPhoto(content.heroMobileMediaSlug);
  const desktopHeroImage = desktopHero ? getImageProps({ src: desktopHero, alt: "", width: 1920, height: 1080, sizes: "100vw", priority: true }).props : null;
  const mobileHeroImage = mobileHero ? getImageProps({ src: mobileHero, alt: "", width: 1080, height: 1440, sizes: "100vw", priority: true }).props : null;
  const equipmentPhoto = availableEditorialPhoto(content.equipmentMediaSlug);
  const storyPhoto = availableEditorialPhoto(content.storyMediaSlug);
  const safetyPhoto = availableEditorialPhoto(content.safetyMediaSlug);
  const hasIllustrativePhotography = [content.heroMediaSlug, content.heroMobileMediaSlug, content.storyMediaSlug, content.safetyMediaSlug, content.equipmentMediaSlug]
    .some((slug) => Boolean(availableEditorialPhoto(slug)) && isIllustrativeStock(slug));
  const padiLogo = authorizedPadiLogo(instructor.certificationLogoSlug, instructor.trademarkAuthorization);
  const portrait = resolvePhoto(instructor.portraitSlug ?? "", "Instructor portrait");
  const supporting = instructor.supportingPhotoSlugs.map((slug, index) => resolvePhoto(slug, ["Underwater photograph", "Teaching photograph", "Preparation photograph"][index] ?? "Instructor photograph"));
  const visibleFaqs = content.faqSlugs.flatMap((slug) => {
    const faq = publicationRecords.faqs.find((record) => record.slug === slug);
    return faq && (!isPublicBuild() || faq.approval.status === "approved") ? [faq] : [];
  });

  return <>
    <section className="about-hero dark-section" aria-labelledby="about-heading">
      {(desktopHeroImage || mobileHeroImage) && <picture className="about-hero-picture">{mobileHeroImage && <source media="(max-width: 767px)" srcSet={mobileHeroImage.srcSet} sizes="100vw" />}<img {...(desktopHeroImage ?? mobileHeroImage!)} className="about-hero-image" alt="" /></picture>}
      <div className="container about-hero-content"><h1 id="about-heading">{content.heroHeading}</h1><p>{content.heroDescription}</p></div>
    </section>
    <section className="about-introduction container" aria-labelledby="about-business-heading"><div className="about-story-media">{storyPhoto ? <Image src={storyPhoto} alt="Scuba diver swimming over a reef in clear blue water." fill sizes="(max-width: 767px) 100vw, 50vw" /> : <span>Underwater photography pending</span>}</div><div className="about-story-copy"><h2 id="about-business-heading">{content.businessHeading}</h2>{content.businessParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{hasIllustrativePhotography && <p className="about-stock-disclosure">Illustrative diving photography.</p>}</div></section>
    <section className="instructor-section" aria-labelledby="instructor-heading"><div className="container">
      <h2 id="instructor-heading">Meet Your Instructor</h2>
      <div className="instructor-layout">
        <div className="instructor-photo-column"><InstructorPhotography portrait={portrait} supporting={supporting} /></div>
        <div className="instructor-copy"><h3>{instructor.name}</h3><div className="instructor-designation"><p className="instructor-role">{instructor.role}</p>{padiLogo && <Image src={padiLogo} alt="PADI" width={110} height={44} unoptimized />}</div><h4>{instructor.introductionHeading}</h4>{instructor.biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="instructor-languages"><h4>Languages</h4><p>{instructor.languages.join(" · ")}</p></div>
          <div className="instructor-qualifications"><h4>Professional Qualifications</h4><ul>{instructor.qualifications.map((qualification) => <li key={qualification}>{qualification}</li>)}</ul></div>
        </div>
        <div className="instructor-philosophy"><h4>My Teaching Philosophy</h4>{instructor.teachingPhilosophy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<p className="instructor-closing">{instructor.closingStatement}</p></div>
      </div>
    </div></section>
    <section className="about-safety-section dark-section" aria-labelledby="about-safety-heading"><div className="container about-safety-grid"><div className="about-safety-lead"><h2 id="about-safety-heading">{content.safetyHeading}</h2><p>{content.safetyIntroduction}</p><div className="about-safety-media">{safetyPhoto ? <Image src={safetyPhoto} alt="Person handling a rope beside scuba cylinders on a boat." fill sizes="(max-width: 767px) 100vw, 50vw" /> : <span>Preparation photography pending</span>}</div></div><div className="about-disclosures">{content.safetyTopics.map((topic) => <details key={topic.title}><summary>{topic.title}</summary><p>{topic.detail}</p></details>)}</div></div></section>
    <section className="about-equipment container" aria-labelledby="about-equipment-heading"><div className="about-equipment-media">{equipmentPhoto ? <Image src={equipmentPhoto} alt="Scuba buoyancy equipment, regulator and accessories arranged beside a window." fill sizes="(max-width: 767px) 100vw, 50vw" /> : <span>Equipment photography pending</span>}</div><div><h2 id="about-equipment-heading">{content.equipmentHeading}</h2>{content.equipmentParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></section>
    {visibleFaqs.length > 0 && <section className="about-faq container" aria-labelledby="about-faq-heading"><h2 id="about-faq-heading">{content.faqHeading}</h2><div className="about-disclosures">{visibleFaqs.map((faq) => <details key={faq.slug}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div></section>}
    <section className="about-enquiry dark-section" aria-labelledby="about-enquiry-heading"><div className="container"><h2 id="about-enquiry-heading">{content.enquiryHeading}</h2><p>{content.enquiryDescription}</p><ActionLink href={buildWhatsAppEnquiryUrl()} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</ActionLink><p className="about-location">{businessConfig.location}</p></div></section>
  </>;
}
