import { HeroBackground } from "./hero-background";
import { ActionLink } from "@/components/ui/action-link";
import { homepageContent } from "@/content/homepage.mts";
import { businessConfig } from "@/config/business.mts";
import { isPublicBuild } from "@/config/deployment.mts";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp.mts";

export function HomeHero() {
  const { hero } = homepageContent;
  return <section className="home-presentation home-hero" aria-labelledby="home-heading">
    <HeroBackground />
    <div className="container"><div className="hero-copy">
      <p className="hero-location">{businessConfig.location}</p>
      <h1 id="home-heading">{hero.heading}</h1>
      <p className="hero-description">{hero.description}</p>
      <div className="hero-actions"><ActionLink href="/dive-packages">{hero.primaryLabel}</ActionLink><ActionLink variant="secondary" href={buildWhatsAppEnquiryUrl()}>{hero.secondaryLabel}</ActionLink></div>
      {!isPublicBuild() && <p className="approval-notice">Draft. Pending publication approval.</p>}
    </div></div>
  </section>;
}
