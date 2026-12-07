import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/business.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import { sitePages } from "@/content/pages.mts";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isPublicBuild()) return [];

  // The release gate verifies every registered route before this is generated.
  return Object.keys(sitePages).map((pathname) => ({
    url: new URL(pathname, businessConfig.websiteUrl).href,
  }));
}
