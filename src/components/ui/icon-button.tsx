import type { ComponentProps } from "react";

export function IconButton({ className = "", ...props }:
  ComponentProps<"button"> & { "aria-label": string }) {
  return <button type="button" className={`icon-button ${className}`} {...props} />;
}
