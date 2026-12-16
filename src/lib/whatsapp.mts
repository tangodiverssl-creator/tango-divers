import { businessConfig, businessWhatsAppNumber } from "../config/business.mts";

type WhatsAppEnquiry =
  | { kind: "general" }
  | { kind: "package"; packageName: string }
  | { kind: "dive-site"; diveSiteName: string };

export function buildWhatsAppEnquiryUrl(
  enquiry: WhatsAppEnquiry = { kind: "general" },
): string {
  const greeting = `Hi ${businessConfig.name},`;
  let message = `${greeting} I would like to enquire about diving in ${businessConfig.location}.`;

  if (enquiry.kind !== "general") {
    const isPackageEnquiry = enquiry.kind === "package";
    const enquiryName = (isPackageEnquiry ? enquiry.packageName : enquiry.diveSiteName).trim();
    if (!enquiryName) {
      throw new Error("Provide the selected package or dive-site name.");
    }

    if (isPackageEnquiry) message = `${greeting} I would like to enquire about the dive package ${enquiryName}.`;
    else message = `Hello ${businessConfig.name}! I'm interested in diving at ${enquiryName} in ${businessConfig.location}. Could you please share available dates, suitable diving packages, pricing and reservation details? Thank you!`;
  }

  return `https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(message)}`;
}
