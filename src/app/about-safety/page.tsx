import { AboutSafetyPageContent } from "@/components/about-safety/about-safety-page";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("/about-safety");

export default function AboutSafetyPage() {
  return <AboutSafetyPageContent />;
}
