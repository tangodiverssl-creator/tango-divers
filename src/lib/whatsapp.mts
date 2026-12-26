import { businessConfig, businessWhatsAppNumber } from "../config/business.mts";
import { contactEnquirySubjects, contactPageContent, type ContactEnquirySubject } from "../content/contact.mts";

export interface ContactFormEnquiry {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

export type ContactFormField = keyof ContactFormEnquiry;
export type ContactFormErrors = Partial<Record<ContactFormField, string>>;

export function validateContactFormEnquiry(enquiry: ContactFormEnquiry): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = enquiry.name.trim();
  const email = enquiry.email.trim();
  const message = enquiry.message.trim();
  if (!name) errors.name = "Enter your full name.";
  else if (name.length > 100) errors.name = "Use 100 characters or fewer for your name.";
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) errors.email = "Enter a valid email address of 254 characters or fewer.";
  if (!contactEnquirySubjects.includes(enquiry.subject as ContactEnquirySubject)) errors.subject = "Choose a valid enquiry subject.";
  if (!message) errors.message = "Enter your message.";
  else if (message.length > 1000) errors.message = "Use 1,000 characters or fewer for your message.";
  return errors;
}

export function composeContactFormMessage(enquiry: ContactFormEnquiry): string {
  const errors = validateContactFormEnquiry(enquiry);
  if (Object.keys(errors).length) throw new Error("Complete the required Contact enquiry fields before opening WhatsApp.");
  const lines = [
    `Hi ${businessConfig.name},`, "", contactPageContent.formMessageIntroduction, "",
    `Name: ${enquiry.name.trim()}`,
    ...(enquiry.email.trim() ? [`Email: ${enquiry.email.trim()}`] : []),
    `Subject: ${enquiry.subject}`, "", "Message:", enquiry.message.trim(), "", contactPageContent.formMessageClosing,
  ];
  return lines.join("\n");
}

export function buildContactFormWhatsAppUrl(enquiry: ContactFormEnquiry): string {
  return `https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(composeContactFormMessage(enquiry))}`;
}

type WhatsAppEnquiry =
  | { kind: "general" }
  | { kind: "contact" }
  | { kind: "package"; packageName: string }
  | { kind: "dive-site"; diveSiteName: string };

export function buildWhatsAppEnquiryUrl(
  enquiry: WhatsAppEnquiry = { kind: "general" },
): string {
  const greeting = `Hi ${businessConfig.name},`;
  let message = `${greeting} I would like to enquire about diving in ${businessConfig.location}.`;

  if (enquiry.kind === "contact") {
    message = `Hello ${businessConfig.name}! I'd like to enquire about scuba diving experiences in Tangalle. Could you please share more information about the available options?`;
  } else if (enquiry.kind !== "general") {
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
