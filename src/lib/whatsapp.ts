// Shared by the server-rendered links and the enquiry form in the browser.

export interface Enquiry {
  topic?: string | undefined;
  name?: string | undefined;
  /** ISO dates, as given by a date input. */
  date?: string | undefined;
  flightDate?: string | undefined;
  people?: string | undefined;
  experience?: string | undefined;
}

const formatDate = (isoDate: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );

export function composeMessage(enquiry: Enquiry = {}): string {
  const name = enquiry.name?.trim();
  return [
    `Hi Tango Divers! ${name ? `I'm ${name}. ` : ""}I would like to ask about ${enquiry.topic || "diving in Tangalle"}.`,
    enquiry.date && `Date: ${formatDate(enquiry.date)}`,
    enquiry.people && `People: ${enquiry.people}`,
    enquiry.experience && `Experience: ${enquiry.experience}`,
    enquiry.flightDate && `Flying on: ${formatDate(enquiry.flightDate)}`,
    "(from tangodivers.com)",
  ]
    .filter(Boolean)
    .join("\n");
}

export const whatsappUrl = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
