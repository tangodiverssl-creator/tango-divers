import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import { businessConfig } from "@/config/business.mts";
import { siteMedia } from "@/config/media.mts";
import { isPublicBuild } from "@/config/deployment.mts";

export function Brand() {
  // Preview-only until brand publication approval is explicitly integrated.
  const hasPreviewLogo = !isPublicBuild() && existsSync(join(process.cwd(), "public", siteMedia.logo.source));
  return (
    <Link href="/" className="brand" aria-label={`${businessConfig.name} home`}>
      {hasPreviewLogo ? (
        <Image src={siteMedia.logo.source} alt={businessConfig.name} fill sizes="180px" className="brand-image" />
      ) : <span>{businessConfig.name}</span>}
    </Link>
  );
}
