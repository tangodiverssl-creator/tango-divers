import type { DivePackage, DiveSite } from "./content.ts";

const amount = new Intl.NumberFormat("en-US");

export function formatDuration(minutes: number) {
  const hours = minutes / 60;
  return `${amount.format(hours)} ${hours === 1 ? "hour" : "hours"}`;
}

export const formatDepth = ({ minDepth, maxDepth }: DiveSite["data"]) => `${minDepth}–${maxDepth} m`;

/** International price first, then the local one. Empty when both are on request. */
export function formatPrices({ priceUsd, priceLkr }: DivePackage["data"]) {
  return [
    priceUsd !== null && `US$${amount.format(priceUsd)}`,
    priceLkr !== null && `LKR ${amount.format(priceLkr)}`,
  ].filter((price) => price !== false);
}
