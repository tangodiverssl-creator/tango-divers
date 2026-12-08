import { ContentPage } from "@/components/layout/content-page";
import { availableSocialLinks, businessConfig } from "@/config/business.mts";
import { buildPageMetadata } from "@/lib/metadata";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp.mts";

export const metadata = buildPageMetadata("/contact");

export default function ContactPage() {
  return (
    <ContentPage pathname="/contact">
      <p>{businessConfig.location}</p>
      <ul className="list-disc pl-6">
        <li>
          <a href={buildWhatsAppEnquiryUrl()}>Enquire on WhatsApp</a>
        </li>
        <li>
          <a href={`tel:${businessConfig.telephone}`}>Call {businessConfig.telephoneDisplay}</a>
        </li>
        <li>
          <a href={`mailto:${businessConfig.email}`}>Email {businessConfig.email}</a>
        </li>
        {availableSocialLinks.map(({ label, url }) => (
          <li key={label}>
            <a href={url}>{label}</a>
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}
