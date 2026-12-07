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

    const enquirySubject = isPackageEnquiry ? "the dive package" : "diving at";
    message = `${greeting} I would like to enquire about ${enquirySubject} ${enquiryName}.`;
  }

  return `https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(message)}`;
}
