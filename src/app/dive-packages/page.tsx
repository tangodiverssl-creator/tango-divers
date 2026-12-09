import { PackagesPage } from "@/components/packages/packages-page";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata("/dive-packages");

export default function DivePackagesPage() {
  return <PackagesPage />;
}
