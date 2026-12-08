import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import { businessConfig } from "@/config/business.mts";
import { siteMedia } from "@/config/media.mts";

export function Brand() {
  // Public builds validate approval and bytes before rendering this component.
  const hasLogo = existsSync(join(process.cwd(), "public", siteMedia.logo.source));
  return (
    <Link href="/" className="brand" aria-label={`${businessConfig.name} home`}>
      {hasLogo && <Image src={siteMedia.logo.source} alt="" width={112} height={112}
        sizes="112px" className="brand-image" />}
      <span className="brand-wordmark" aria-hidden="true">{businessConfig.name}</span>
    </Link>
  );
}
