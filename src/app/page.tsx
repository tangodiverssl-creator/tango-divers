import { buildPageMetadata } from "@/lib/metadata";
import { HomeHero } from "@/components/home/home-hero";
import { HomeIntroduction } from "@/components/home/home-introduction";
import { FeaturedDiveExperiences } from "@/components/home/featured-dive-experiences";
import { DiveSitePreview } from "@/components/home/dive-site-preview";
import { GalleryPreview } from "@/components/home/gallery-preview";
import { CustomerReviews } from "@/components/home/customer-reviews";
import { HomeFaq } from "@/components/home/home-faq";
import { HomeEnquiry } from "@/components/home/home-enquiry";

export const metadata = buildPageMetadata("/");

export default function HomePage() {
  return <><HomeHero /><HomeIntroduction /><FeaturedDiveExperiences /><DiveSitePreview /><GalleryPreview /><CustomerReviews /><HomeFaq /><HomeEnquiry /></>;
}
