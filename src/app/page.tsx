import { ContentPage } from "@/components/layout/content-page";
import { buildPageMetadata } from "@/lib/metadata";
import { HeroBackground } from "@/components/home/hero-background";

export const metadata = buildPageMetadata("/");

export default function HomePage() {
  return <ContentPage pathname="/" background={<HeroBackground />} />;
}
