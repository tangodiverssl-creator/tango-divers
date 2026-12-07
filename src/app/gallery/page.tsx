import { ContentPage } from "@/components/layout/content-page";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("/gallery");

export default function GalleryPage() {
  return <ContentPage pathname="/gallery" />;
}
