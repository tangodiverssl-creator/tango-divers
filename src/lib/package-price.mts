import type { PackagePrice } from "../types/content.ts";

export function formatPackagePrice(price: PackagePrice | undefined, locale = "en-US"): string {
  if (!price || price.kind === "on-request") return "Price on enquiry";
  if (!Number.isFinite(price.amount) || price.amount < 0) throw new Error("Invalid package price.");
  const formatted = new Intl.NumberFormat(locale, { style: "currency", currency: price.currency, maximumFractionDigits: 0 }).format(price.amount);
  return price.currency === "USD" ? `${formatted} USD` : formatted;
}
