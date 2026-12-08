import { existsSync } from "node:fs";
import { join } from "node:path";
import { siteMedia } from "@/config/media.mts";
import { HeroMedia } from "./hero-media";

export function HeroBackground() {
  // Release validation requires current approval for all five site assets.
  // Development can still show available drafts without approving them.
  const availableSource = (source: string) =>
    existsSync(join(process.cwd(), "public", source)) ? source : undefined;

  return <HeroMedia
    desktopVideo={availableSource(siteMedia.hero.desktopVideo.source)}
    mobileVideo={availableSource(siteMedia.hero.mobileVideo.source)}
    desktopPoster={availableSource(siteMedia.hero.desktopPoster.source)}
    mobilePoster={availableSource(siteMedia.hero.mobilePoster.source)}
  />;
}
