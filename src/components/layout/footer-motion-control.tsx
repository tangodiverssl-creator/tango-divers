"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { backgroundMotionEvent, getSessionMotionOverride, setSessionMotionOverride, type BackgroundMotionDetail } from "@/components/home/background-motion";

function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
function prefersReducedMotion() { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }

export function FooterMotionControl({ hasBackgroundVideo }: { hasBackgroundVideo: boolean }) {
  const pathname = usePathname();
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion, () => false);
  const [userOverride, setUserOverride] = useState<boolean | null>(getSessionMotionOverride);
  const isMotionEnabled = userOverride ?? !reducedMotion;
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const resetOverride = () => { setSessionMotionOverride(null); setUserOverride(null); };
    query.addEventListener("change", resetOverride);
    return () => query.removeEventListener("change", resetOverride);
  }, []);
  function toggleMotion() {
    const enabled = !isMotionEnabled;
    setSessionMotionOverride(enabled);
    setUserOverride(enabled);
    window.dispatchEvent(new CustomEvent<BackgroundMotionDetail>(backgroundMotionEvent, { detail: { enabled } }));
  }
  if (pathname !== "/" || !hasBackgroundVideo) return null;
  return <button type="button" className="footer-motion-control" role="switch" aria-label="Background motion" aria-checked={isMotionEnabled} onClick={toggleMotion}>
    <span className="footer-motion-label">Background motion</span><span className="footer-motion-track" aria-hidden="true"><span className="footer-motion-thumb" /></span>
  </button>;
}
