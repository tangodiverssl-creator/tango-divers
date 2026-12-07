import type { Metadata } from "next";
import type { ReactNode } from "react";
import { businessConfig } from "@/config/business.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.websiteUrl),
  robots: isPublicBuild() ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={businessConfig.language}>
      <body>
        <a
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-white focus:p-2"
          href="#main-content"
        >
          Skip to content
        </a>
        <main id="main-content" tabIndex={-1} className="mx-auto max-w-3xl px-6 py-12">
          {children}
        </main>
      </body>
    </html>
  );
}
