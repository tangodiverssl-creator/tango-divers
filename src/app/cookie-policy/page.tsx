import { ContentPage } from "@/components/layout/content-page";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("/cookie-policy");

export default function CookiePolicyPage() {
  return <ContentPage pathname="/cookie-policy" />;
}
