import { existsSync } from "node:fs";
import { join } from "node:path";
import { publicationRecords } from "@/content/records.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import { EditorialImage } from "./editorial-image";

export function EditorialMedia({ mediaSlug, className = "", sizes = "(max-width: 767px) 100vw, 50vw" }: { mediaSlug: string; className?: string; sizes?: string }) {
  const media = publicationRecords.galleryMedia.find((record) => record.slug === mediaSlug && (!isPublicBuild() || record.approval.status === "approved"));
  const hasPhoto = media?.kind === "photo" && existsSync(join(process.cwd(), "public", media.source));
  const fallback = !isPublicBuild() && <>
      <div className="ocean-placeholder" aria-hidden="true"><span /><span /><span /></div>
      <p className="placeholder-caption">Illustrative placeholder · photograph pending</p>
    </>;
  return <div className={`editorial-media ${className}`}>
    {hasPhoto ? <EditorialImage key={media.source} source={media.source} alt={media.alt} sizes={sizes} fallback={fallback} /> : fallback}
  </div>;
}
