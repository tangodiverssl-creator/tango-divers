import { ContactPageContent } from "@/components/contact/contact-page";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("/contact");

export default function ContactPage() {
  return <ContactPageContent />;
}
