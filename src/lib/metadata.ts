import type { Metadata } from "next";
import { businessConfig } from "@/config/business.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import { sitePages, type SitePath } from "@/content/pages.mts";

export function buildPageMetadata(pathname: SitePath): Metadata {
  const { title, description } = sitePages[pathname];
  const fullTitle = pathname === "/" ? title : `${title} | ${businessConfig.name}`;
  const publicPathname = isPublicBuild() ? pathname : undefined;

  return {
    title: fullTitle,
    description,
    alternates: publicPathname ? { canonical: publicPathname } : undefined,
    openGraph: {
      title: fullTitle,
      description,
      url: publicPathname,
      siteName: businessConfig.name,
      type: "website",
    },
  };
}
