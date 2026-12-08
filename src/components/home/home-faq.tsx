import { homepageContent } from "@/content/homepage.mts";
import { publicationRecords } from "@/content/records.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import { ActionLink } from "@/components/ui/action-link";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp.mts";

export function HomeFaq() {
  const content = homepageContent.faq;
  const homepageFrequentlyAskedQuestions = content.slugs.flatMap((slug) => publicationRecords.faqs.filter((faq) => faq.slug === slug && (!isPublicBuild() || faq.approval.status === "approved")));
  return <section className="home-section faq-section container" aria-labelledby="faq-heading"><div className="faq-introduction"><h2 id="faq-heading">{content.heading}</h2>{!isPublicBuild() && <p className="draft-label">Draft answers · business approval pending</p>}</div>
    <div className="faq-list">{homepageFrequentlyAskedQuestions.map((faq) => <details key={faq.slug}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}<p><ActionLink variant="text" href={buildWhatsAppEnquiryUrl()}>{content.linkLabel}</ActionLink></p></div>
  </section>;
}
