import { ContentPage } from "@/components/layout/content-page";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("/terms-and-conditions");

export default function TermsAndConditionsPage() {
  return <ContentPage pathname="/terms-and-conditions" />;
}
