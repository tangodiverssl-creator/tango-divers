"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export function BackToTop() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [isContactInteractionVisible, setIsContactInteractionVisible] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setIsVisible(window.scrollY >= 600 && document.documentElement.scrollHeight - window.innerHeight > 600);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const footer = document.querySelector(".site-footer");
    const observer = new IntersectionObserver(([entry]) => setIsFooterVisible(entry.isIntersecting));
    if (footer) observer.observe(footer);
    const contactAreas = document.querySelectorAll(".contact-methods, .contact-location-section");
    const visibleContactAreas = new Set<Element>();
    const contactObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibleContactAreas.add(entry.target);
        else visibleContactAreas.delete(entry.target);
      }
      setIsContactInteractionVisible(visibleContactAreas.size > 0);
    });
    contactAreas.forEach((area) => contactObserver.observe(area));
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); observer.disconnect(); contactObserver.disconnect(); if (frame) cancelAnimationFrame(frame); };
  }, [pathname]);
  function scrollToTop() {
    // Move focus before hiding the button so keyboard focus stays in the page.
    document.querySelector<HTMLElement>("#main-content")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  const canShow = isVisible && !isFooterVisible && !isContactInteractionVisible;
  return <button ref={buttonRef} type="button" className={`back-to-top ${canShow ? "back-to-top--visible" : ""}`} aria-label="Back to top" tabIndex={canShow ? 0 : -1} aria-hidden={!canShow} onClick={scrollToTop}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20V4m0 0-7 7m7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </button>;
}
