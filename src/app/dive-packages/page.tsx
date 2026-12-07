import { ContentPage } from "@/components/layout/content-page";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("/dive-packages");

export default function DivePackagesPage() {
  return <ContentPage pathname="/dive-packages" />;
}
