import { ContentPage } from "@/components/layout/content-page";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("/privacy-policy");

export default function PrivacyPolicyPage() {
  return <ContentPage pathname="/privacy-policy" />;
}
