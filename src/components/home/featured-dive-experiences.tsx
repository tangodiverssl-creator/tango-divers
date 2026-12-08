import { homepageContent } from "@/content/homepage.mts";
import { publicationRecords } from "@/content/records.mts";
import { illustrativeDiveExperiences } from "@/content/homepage-drafts.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import { ActionLink } from "@/components/ui/action-link";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp.mts";
import { EditorialMedia } from "./editorial-media";

export function FeaturedDiveExperiences() {
  const content = homepageContent.experiences;
  const featuredDiveExperiences = content.slugs.flatMap((slug) => {
    const record = publicationRecords.divePackages.find((experience) => experience.slug === slug && (!isPublicBuild() || experience.approval.status === "approved")) ?? (!isPublicBuild() ? illustrativeDiveExperiences.find((experience) => experience.slug === slug) : undefined);
    return record ? [record] : [];
  });
  return <section className="home-section experiences-section" aria-labelledby="experiences-heading"><div className="container">
    <div className="section-introduction"><h2 id="experiences-heading">{content.heading}</h2><p>{content.description}</p></div>
    <div className="experience-composition">{featuredDiveExperiences.map((experience) => <article key={experience.slug} className="experience">
      <EditorialMedia mediaSlug={experience.mediaSlugs[0] ?? experience.slug} />
      {experience.demonstration && <p className="draft-label">Illustrative category · not a confirmed offering</p>}
      <h3>{experience.name}</h3><p>{experience.description}</p>
      {experience.duration && <p>Duration: {experience.duration}</p>}{experience.eligibility && <p>{experience.eligibility}</p>}
      {experience.price?.kind === "fixed" && <p>{new Intl.NumberFormat("en", { style: "currency", currency: experience.price.currency }).format(experience.price.amount)}</p>}
      <div className="experience-links"><ActionLink variant="text" href="/dive-packages">View package information</ActionLink><ActionLink variant="text" href={buildWhatsAppEnquiryUrl({ kind: "package", packageName: experience.name })}>Enquire about {experience.name.toLowerCase()}</ActionLink></div>
    </article>)}</div>
    <ActionLink variant="text" href="/dive-packages">{content.linkLabel}</ActionLink>
  </div></section>;
}
