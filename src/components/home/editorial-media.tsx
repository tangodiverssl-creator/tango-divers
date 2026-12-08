import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { publicationRecords } from "@/content/records.mts";
import { isPublicBuild } from "@/config/deployment.mts";

export function EditorialMedia({ mediaSlug, className = "", sizes = "(max-width: 767px) 100vw, 50vw" }: { mediaSlug: string; className?: string; sizes?: string }) {
  const media = publicationRecords.galleryMedia.find((record) => record.slug === mediaSlug && (!isPublicBuild() || record.approval.status === "approved"));
  const hasPhoto = media?.kind === "photo" && existsSync(join(process.cwd(), "public", media.source));
  return <div className={`editorial-media ${className}`}>
    {hasPhoto ? <Image src={media.source} alt={media.alt} fill sizes={sizes} loading="lazy" /> : !isPublicBuild() && <>
      <div className="ocean-placeholder" aria-hidden="true"><span /><span /><span /></div>
      <p className="placeholder-caption">Illustrative placeholder · photograph pending</p>
    </>}
  </div>;
}
