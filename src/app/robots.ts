import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/business.mts";
import { isPublicBuild } from "@/config/deployment.mts";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: isPublicBuild() ? new URL("/sitemap.xml", businessConfig.websiteUrl).href : undefined,
  };
}
