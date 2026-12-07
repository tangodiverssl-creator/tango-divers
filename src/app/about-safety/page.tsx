import { ContentPage } from "@/components/layout/content-page";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("/about-safety");

export default function AboutSafetyPage() {
  return <ContentPage pathname="/about-safety" />;
}
