import type { SitePath } from "../content/pages.mts";

interface NavigationDestination { readonly href: SitePath; readonly label: string }

export const primaryNavigation = [
  { href: "/", label: "Home" },
  { href: "/dive-packages", label: "Dive Packages" },
  { href: "/explore-dive-sites", label: "Explore Dive Sites" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about-safety", label: "About & Safety" },
  { href: "/contact", label: "Contact" },
] as const satisfies readonly NavigationDestination[];

export const legalNavigation = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/refund-policy", label: "Refund and Cancellation Policy" },
] as const satisfies readonly NavigationDestination[];
