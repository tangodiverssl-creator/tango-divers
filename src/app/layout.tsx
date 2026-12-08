import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Brand } from "@/components/layout/brand";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BackToTop } from "@/components/ui/back-to-top";
import { businessConfig } from "@/config/business.mts";
import { siteMedia } from "@/config/media.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import "./globals.css";

const manrope = localFont({ src: "../../public/fonts/manrope/manrope-latin-wght-normal.woff2", variable: "--font-manrope", weight: "200 800", display: "swap" });
const inter = localFont({ src: "../../public/fonts/inter/inter-latin-wght-normal.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.websiteUrl),
  // Reuse the approval-bound artwork; an empty local fallback prevents the
  // browser's implicit /favicon.ico request when development media is absent.
  icons: { icon: existsSync(join(process.cwd(), "public", siteMedia.logo.source))
    ? siteMedia.logo.source : "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E" },
  robots: isPublicBuild() ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={businessConfig.language}>
      <body className={`${manrope.variable} ${inter.variable}`}>
        <a
          className="skip-link"
          href="#main-content"
        >
          Skip to content
        </a>
        <SiteHeader brand={<Brand />} />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
