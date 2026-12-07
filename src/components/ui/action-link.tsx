import Link from "next/link";
import type { ComponentProps } from "react";

export function ActionLink({ variant = "primary", className = "", ...props }:
  ComponentProps<typeof Link> & { variant?: "primary" | "secondary" | "text" }) {
  return <Link className={`action-link action-link--${variant} ${className}`} {...props} />;
}
