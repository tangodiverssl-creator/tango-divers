import type { DivePackage, DiveSite, PackageOption } from "./content.ts";

const amount = new Intl.NumberFormat("en-US");

export const formatDepth = ({ minDepth, maxDepth }: DiveSite["data"]) => `${minDepth}–${maxDepth} m`;

export const formatPrice = ({ priceUsd }: PackageOption) =>
  priceUsd === null ? "Ask for price" : `US$${amount.format(priceUsd)}`;

/** How an enquiry names one option. The enquiry form lists the same names. */
export const optionTopic = ({ name }: DivePackage["data"], option: PackageOption) => `${name}: ${option.name}`;
