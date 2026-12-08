type InternationalPhoneNumber = `+${number}`;
type HttpsUrl = `https://${string}`;
type SocialPlatform = "facebook" | "instagram" | "tiktok" | "youtube" | "tripadvisor";

interface SocialLink {
  readonly label: string;
  readonly url: HttpsUrl | null;
}

interface BusinessConfig {
  readonly name: string;
  readonly websiteUrl: HttpsUrl;
  readonly language: "en";
  readonly location: string;
  readonly telephone: InternationalPhoneNumber;
  readonly telephoneDisplay: string;
  readonly whatsappNumber: InternationalPhoneNumber;
  readonly email: `${string}@${string}`;
  readonly address: string | null;
  readonly operatingHours: string | null;
  readonly directionsUrl: HttpsUrl | null;
  readonly logoPath: `/media/${string}` | null;
  readonly socialLinks: Readonly<Record<SocialPlatform, SocialLink>>;
}

export function normalizeWhatsAppNumber(phoneNumber: string): string {
  const normalizedNumber = phoneNumber.replace(/[\s()-]/g, "").replace(/^\+/, "");

  if (!/^[1-9][0-9]{1,14}$/.test(normalizedNumber)) {
    throw new Error("Use an international WhatsApp number including its country code.");
  }

  return normalizedNumber;
}

const primaryPhoneNumber = "+94726534934";

export const businessConfig: BusinessConfig = {
  name: "Tango Divers",
  websiteUrl: "https://tangodivers.com",
  language: "en",
  location: "Tangalle, Sri Lanka",
  telephone: primaryPhoneNumber,
  telephoneDisplay: "+94 72 653 4934",
  whatsappNumber: primaryPhoneNumber,
  email: "chamindumax770@gmail.com",
  address: null,
  operatingHours: null,
  directionsUrl: null,
  logoPath: null,
  socialLinks: {
    facebook: { label: "Facebook", url: "https://www.facebook.com/share/1FG21vuqGQ/" },
    instagram: {
      label: "Instagram",
      url: "https://www.instagram.com/chamindu.max.10?gwpx=MW8xZjZmN3JrNTdtYQ==",
    },
    tiktok: { label: "TikTok", url: "https://www.tiktok.com/@mr73154?_r=1&_t=ZS-9BjOF366Y4a" },
    youtube: { label: "YouTube", url: null },
    tripadvisor: { label: "Tripadvisor", url: null },
  },
};

export const businessWhatsAppNumber = normalizeWhatsAppNumber(businessConfig.whatsappNumber);

export const availableSocialLinks = Object.values(businessConfig.socialLinks).flatMap(
  ({ label, url }) => {
    if (!url || !URL.canParse(url)) return [];

    const socialUrl = new URL(url);
    if (socialUrl.protocol !== "https:" || socialUrl.username || socialUrl.password) {
      return [];
    }

    return [{ label, url: socialUrl.href }];
  },
);
