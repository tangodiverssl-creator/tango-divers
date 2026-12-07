import { ContentPage } from "@/components/layout/content-page";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("/refund-policy");

export default function RefundPolicyPage() {
  return <ContentPage pathname="/refund-policy" />;
}
