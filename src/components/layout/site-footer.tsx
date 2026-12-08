import Link from "next/link";
import { availableSocialLinks, businessConfig } from "@/config/business.mts";
import { legalNavigation, primaryNavigation } from "@/config/navigation.mts";
import { sitePages, type SitePage } from "@/content/pages.mts";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp.mts";
import { Brand } from "./brand";
import { Container } from "@/components/ui/container";
import { ActionLink } from "@/components/ui/action-link";
import { FooterMotionControl } from "./footer-motion-control";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { siteMedia } from "@/config/media.mts";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-introduction">
            <Brand />
            <p>Scuba diving enquiries in {businessConfig.location}.</p>
            <ActionLink variant="secondary" href={buildWhatsAppEnquiryUrl()}>Enquire on WhatsApp</ActionLink>
          </div>
          <nav aria-label="Footer primary"><h2>Explore</h2>
            {primaryNavigation.map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}
          </nav>
          <div className="footer-contact"><h2>Get in touch</h2>
            <a href={`tel:${businessConfig.telephone}`}>{businessConfig.telephoneDisplay}</a>
            <a href={`mailto:${businessConfig.email}`}>{businessConfig.email}</a>
            <nav className="social-links" aria-label="Social media">
              {availableSocialLinks.map(({ label, url }) => <a href={url} key={label}>{label}</a>)}
            </nav>
          </div>
        </div>
        <nav className="legal-navigation" aria-label="Legal">
          {legalNavigation.map(({ href, label }) => <Link href={href} key={href}>{label}{(sitePages[href] as SitePage).approval.status !== "approved" && <span className="legal-status"> (draft)</span>}</Link>)}
        </nav>
        <div className="footer-bottom-row"><p className="copyright">© {new Date().getFullYear()} {businessConfig.name}.</p>
          <FooterMotionControl hasBackgroundVideo={Object.values(siteMedia.hero).some((asset) => asset.source.endsWith(".mp4") && existsSync(join(process.cwd(), "public", asset.source)))} />
        </div>
      </Container>
    </footer>
  );
}
