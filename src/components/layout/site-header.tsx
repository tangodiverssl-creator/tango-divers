"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNavigation } from "@/config/navigation.mts";
import { businessConfig } from "@/config/business.mts";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp.mts";
import { ActionLink } from "@/components/ui/action-link";
import { Container } from "@/components/ui/container";
import { IconButton } from "@/components/ui/icon-button";

export function SiteHeader({ brand }: { brand: ReactNode }) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileNavigationOpen, setIsMobileNavigationOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateScroll = () => setIsScrolled(window.scrollY > 48);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    if (!isMobileNavigationOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    const desktopQuery = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = () => { if (desktopQuery.matches) setIsMobileNavigationOpen(false); };
    desktopQuery.addEventListener("change", closeOnDesktop);
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      desktopQuery.removeEventListener("change", closeOnDesktop);
      menuButton?.focus();
    };
  }, [isMobileNavigationOpen]);

  const navigationLinks = primaryNavigation.map(({ href, label }) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
      onClick={() => setIsMobileNavigationOpen(false)}>{label}</Link>
  ));

  return (
    <>
      <header className={`site-header ${pathname === "/" && !isScrolled ? "site-header--transparent" : ""}`}>
        <Container className="header-inner">
          {brand}
          <nav className="desktop-navigation" aria-label="Primary">{navigationLinks}</nav>
          <ActionLink className="desktop-enquiry" href={buildWhatsAppEnquiryUrl()}>WhatsApp enquiry</ActionLink>
          <IconButton ref={menuButtonRef} className="menu-toggle" aria-label="Open navigation menu"
            aria-expanded={isMobileNavigationOpen} aria-controls="mobile-navigation"
            onClick={() => setIsMobileNavigationOpen(true)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.5" /></svg>
          </IconButton>
        </Container>
      </header>
      <dialog ref={dialogRef} id="mobile-navigation" className="mobile-dialog" aria-labelledby="menu-title"
        onKeyDown={(event) => {
          // Keep Tab cycling within the menu instead of moving to browser chrome.
          if (event.key !== "Tab") return;
          const controls = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not(:disabled)");
          const firstControl = controls[0];
          const lastControl = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === firstControl) {
            event.preventDefault(); lastControl?.focus();
          } else if (!event.shiftKey && document.activeElement === lastControl) {
            event.preventDefault(); firstControl?.focus();
          }
        }}
        onCancel={() => setIsMobileNavigationOpen(false)} onClose={() => setIsMobileNavigationOpen(false)}>
        <div className="mobile-menu-heading">
          <h2 id="menu-title">Explore {businessConfig.name}</h2>
          <IconButton aria-label="Close navigation menu" onClick={() => setIsMobileNavigationOpen(false)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" /></svg>
          </IconButton>
        </div>
        <nav aria-label="Mobile primary">{navigationLinks}</nav>
        <ActionLink href={buildWhatsAppEnquiryUrl()} onClick={() => setIsMobileNavigationOpen(false)}>WhatsApp enquiry</ActionLink>
      </dialog>
    </>
  );
}
