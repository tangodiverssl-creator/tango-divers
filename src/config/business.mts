type InternationalPhoneNumber = `+${number}`;
type HttpsUrl = `https://${string}`;
import type { ContentApproval } from "../types/content.ts";
type SocialPlatform = "facebook" | "instagram" | "tiktok" | "youtube" | "tripadvisor";

interface SocialLink {
  readonly label: string;
  readonly url: HttpsUrl | null;
}

export interface BusinessConfig {
  readonly name: string;
  readonly websiteUrl: HttpsUrl;
  readonly language: "en";
  readonly location: string;
  readonly displayLocation: string;
  readonly telephone: InternationalPhoneNumber;
  readonly telephoneDisplay: string;
  readonly whatsappNumber: InternationalPhoneNumber;
  readonly email: `${string}@${string}`;
  readonly address: string | null;
  readonly operatingHours: string | null;
  readonly directionsUrl: HttpsUrl | null;
  readonly mapLocation: {
    readonly latitude: number | null;
    readonly longitude: number | null;
    readonly originalUrl: HttpsUrl;
    readonly resolvedUrl: HttpsUrl | null;
    readonly embedUrl: HttpsUrl | null;
    readonly embedLoadMode: "automatic-lazy";
    readonly embedApproval: ContentApproval;
    readonly placeName: string | null;
    readonly coordinateSource: string;
    readonly verifiedOn: string;
    readonly verificationStatus: "client-link-resolved" | "verified";
    readonly approval: ContentApproval;
  };
  readonly logoPath: `/media/${string}` | null;
  readonly socialLinks: Readonly<Record<SocialPlatform, SocialLink>>;
  readonly contactMethodsApproval: ContentApproval;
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
  displayLocation: "Tangalle, Southern Province, Sri Lanka",
  telephone: primaryPhoneNumber,
  telephoneDisplay: "+94 72 653 4934",
  whatsappNumber: primaryPhoneNumber,
  email: "chamindumax770@gmail.com",
  address: null,
  operatingHours: null,
  directionsUrl: "https://maps.app.goo.gl/trtpUYt4HFqpnpDA7?g_st=aw",
  mapLocation: {
    latitude: 6.0189143,
    longitude: 80.7911624,
    originalUrl: "https://maps.app.goo.gl/trtpUYt4HFqpnpDA7?g_st=aw",
    resolvedUrl: "https://www.google.com/maps/place/6.018914,80.791162/data=!4m6!3m5!1s0!7e2!8m2!3d6.0189143!4d80.79116239999999!18m1!1e1",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d4649.793502770409!2d80.791162!3d6.018914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNsKwMDEnMDguMSJOIDgwwrA0NycyOC4yIkU!5e1!3m2!1sen!2slk!4v1798023002466!5m2!1sen!2slk",
    embedLoadMode: "automatic-lazy",
    embedApproval: { status: "draft" },
    placeName: null,
    coordinateSource: "Client-supplied Google Maps short link; destination /place/ coordinates and !3d/!4d pin coordinates agree. Map camera center differs.",
    verifiedOn: "2026-12-23",
    verificationStatus: "client-link-resolved",
    approval: { status: "draft" },
  },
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
  contactMethodsApproval: { status: "draft" },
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
