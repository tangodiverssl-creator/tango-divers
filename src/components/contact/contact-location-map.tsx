"use client";

import { useEffect, useState } from "react";
import { businessConfig } from "@/config/business.mts";
import { isValidGoogleMapEmbedUrl } from "@/config/google-map-embed.mts";

const location = businessConfig.mapLocation;
const embedUrl = isValidGoogleMapEmbedUrl(location.embedUrl, location.latitude, location.longitude) ? location.embedUrl : null;

export function ContactLocationMap() {
  const [loadState, setLoadState] = useState<"loading" | "loaded" | "delayed">("loading");

  useEffect(() => {
    if (!embedUrl || loadState !== "loading") return;
    // The iframe may be blocked without a reliable cross-origin error event.
    const timeout = window.setTimeout(() => setLoadState("delayed"), 15000);
    return () => window.clearTimeout(timeout);
  }, [loadState]);

  return <div className="contact-map-shell">
    {embedUrl ? <iframe title="Google Maps Satellite view of the client-supplied Tango Divers location in Tangalle"
      src={embedUrl} className="contact-map-frame" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"
      onLoad={() => setLoadState("loaded")} /> : <div className="contact-map-unavailable" role="status">
      The embedded map is unavailable. Use Get directions to open the supplied location in Google Maps.
    </div>}
    <div className="contact-map-active-actions">
      {embedUrl && <span role="status">{loadState === "loading" ? "Loading Google Maps Satellite view…" : loadState === "delayed" ? "The map is taking longer than expected. Use Get directions if it remains blank." : "If the map is blank or blocked, use Get directions."}</span>}
      <a href={location.originalUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
      <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>
    </div>
  </div>;
}
