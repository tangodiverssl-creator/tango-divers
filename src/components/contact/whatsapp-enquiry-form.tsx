"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { contactPageContent } from "@/content/contact.mts";
import { buildContactFormWhatsAppUrl, buildWhatsAppEnquiryUrl, validateContactFormEnquiry,
  type ContactFormEnquiry, type ContactFormErrors, type ContactFormField } from "@/lib/whatsapp.mts";

const initialEnquiry: ContactFormEnquiry = { name: "", email: "", subject: "General enquiry", message: "" };
const subscribeHydration = () => () => {};

export function WhatsAppEnquiryForm() {
  // The server renders only a direct link so a no-JavaScript form cannot leak fields via a GET request.
  const isEnhanced = useSyncExternalStore(subscribeHydration, () => true, () => false);
  const [enquiry, setEnquiry] = useState<ContactFormEnquiry>(initialEnquiry);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const isSubmitting = useRef(false);

  if (!isEnhanced) return <div className="contact-form-fallback">
    <h3>{contactPageContent.formHeading}</h3>
    <p>{contactPageContent.formDescription}</p>
    <a href={buildWhatsAppEnquiryUrl()} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>
  </div>;

  function update(field: ContactFormField, value: string) {
    setEnquiry((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting.current) return;
    const nextErrors = validateContactFormEnquiry(enquiry);
    setErrors(nextErrors);
    const firstInvalidField = (Object.keys(nextErrors) as ContactFormField[])[0];
    if (firstInvalidField) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)?.focus();
      setStatus("Review the highlighted fields before opening WhatsApp.");
      return;
    }
    isSubmitting.current = true;
    setStatus("Your enquiry is ready. Review and send it in WhatsApp.");
    // Same-tab navigation avoids popup blocking. The visitor still confirms sending in WhatsApp.
    window.location.assign(buildContactFormWhatsAppUrl(enquiry));
    window.setTimeout(() => { isSubmitting.current = false; }, 1200);
  }

  return <form ref={formRef} className="contact-enquiry-form" onSubmit={submit} noValidate>
    <h3>{contactPageContent.formHeading}</h3>
    <p>{contactPageContent.formDescription}</p>
    <div className="contact-form-fields">
      <div><label htmlFor="contact-full-name">Full name <span aria-hidden="true">*</span></label>
        <input id="contact-full-name" name="name" autoComplete="name" required maxLength={100} value={enquiry.name} onChange={(event) => update("name", event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} />
        {errors.name && <p id="contact-name-error" className="contact-field-error">{errors.name}</p>}</div>
      <div><label htmlFor="contact-email">Email address <span className="contact-optional">optional</span></label>
        <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} value={enquiry.email} onChange={(event) => update("email", event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} />
        {errors.email && <p id="contact-email-error" className="contact-field-error">{errors.email}</p>}</div>
      <div><label htmlFor="contact-subject">Enquiry subject</label>
        <select id="contact-subject" name="subject" value={enquiry.subject} onChange={(event) => update("subject", event.target.value)} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "contact-subject-error" : undefined}>
          {contactPageContent.formSubjectOptions.map((subject) => <option key={subject} value={subject}>{subject}</option>)}
        </select>{errors.subject && <p id="contact-subject-error" className="contact-field-error">{errors.subject}</p>}</div>
      <div><label htmlFor="contact-message">Your message <span aria-hidden="true">*</span></label>
        <textarea id="contact-message" name="message" required maxLength={1000} rows={6} value={enquiry.message} onChange={(event) => update("message", event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} />
        {errors.message && <p id="contact-message-error" className="contact-field-error">{errors.message}</p>}</div>
    </div>
    <button className="contact-form-submit" type="submit">Send via WhatsApp</button>
    <p className="contact-form-disclosure">{contactPageContent.formDisclosure}</p>
    <p className="contact-form-status" role="status" aria-live="polite">{status}</p>
  </form>;
}
