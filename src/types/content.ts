export type ContentApproval =
  | { readonly status: "draft" }
  | { readonly status: "verified"; readonly verificationReference: string }
  | {
      readonly status: "approved";
      readonly approvalReference: string;
      readonly revisionFingerprint: string;
    };

interface ContentRecord {
  readonly slug: string;
  readonly approval: ContentApproval;
  readonly demonstration?: boolean;
}

export type LocalMediaPath = `/media/${string}`;

export type GalleryMedia = ContentRecord & {
  readonly id?: string;
  readonly contentSource?: "client-supplied";
  readonly title: string;
  readonly source: LocalMediaPath;
  readonly caption?: string;
  readonly categories?: readonly GalleryCategory[];
  readonly displayOrder?: number;
  readonly layout?: "standard" | "featured" | "portrait" | "wide";
  readonly dimensions?: { readonly width: number; readonly height: number };
  readonly featured?: boolean;
  readonly relatedDiveSiteSlug?: string;
  readonly relatedPackageSlug?: string;
  readonly stockProvenance?: {
    readonly platform: "Unsplash" | "Pexels";
    readonly sourcePageUrl: string;
    readonly creator: string;
    readonly licenseUrl: string;
    readonly downloadDate: string;
    readonly originalFilename: string;
    readonly usageRestrictions: string;
    readonly attributionRequired: boolean;
    readonly temporary: true;
  };
  readonly rights?: { readonly status: "pending" } | { readonly status: "verified"; readonly owner: string; readonly evidenceReference: string };
  readonly mediaApproval?: ContentApproval;
} & (
    | { readonly kind: "photo"; readonly alt: string }
    | { readonly kind: "video"; readonly poster?: LocalMediaPath; readonly captions?: LocalMediaPath; readonly durationSeconds?: number; readonly description?: string; readonly audioStatus?: "silent" | "meaningful" }
  );

export type GalleryCategory = "underwater" | "marine-life" | "diving-experiences" | "dive-sites" | "behind-the-scenes";

export interface DivePackage extends ContentRecord {
  readonly name: string;
  readonly description: string;
  readonly duration?: string;
  readonly inclusions: readonly string[];
  readonly eligibility?: string;
  readonly terms?: string;
  readonly price?:
    | { readonly kind: "fixed"; readonly amount: number; readonly currency: string }
    | { readonly kind: "on-request" };
  readonly mediaSlugs: readonly string[];
  readonly detailedDescription?: string;
  readonly experienceCategory?: string;
  readonly experienceDurationMinutes?: number;
  readonly underwaterDurationMinutes?: number;
  readonly depthMetres?: { readonly min: number; readonly max: number };
  readonly diveCount?: number;
  readonly locationCount?: number;
  readonly specialLocations?: readonly { readonly name: string; readonly status: "illustrative" | "verified"; readonly siteSlug?: string }[];
  readonly internationalPrice?: PackagePrice;
  readonly localPrice?: PackagePrice;
  readonly pricingUnit?: "person";
  readonly exclusions?: readonly string[];
  readonly certificationRequirements?: string;
  readonly importantInformation?: string;
  readonly featuredOnHomepage?: boolean;
  readonly displayOrder?: number;
}

export type PackagePrice =
  | { readonly kind: "fixed"; readonly amount: number; readonly currency: "USD" | "LKR" }
  | { readonly kind: "on-request" };

export interface DiveSite extends ContentRecord {
  readonly id?: string;
  readonly name: string;
  readonly description: string;
  readonly fullDescription?: string;
  readonly coordinateStatus?: "unverified" | "verified";
  readonly coordinates?: { readonly latitude: number; readonly longitude: number };
  readonly schematicPosition?: { readonly x: number; readonly y: number };
  readonly depthMetres?: { readonly min: number; readonly max: number };
  readonly difficulty?: string;
  readonly eligibility?: string;
  readonly certificationRequirements?: string;
  readonly seasonalInformation?: string;
  readonly marineLifeInformation?: string;
  readonly restrictions?: string;
  readonly mediaSlugs: readonly string[];
  readonly videoMediaSlug?: string;
  readonly relatedPackageSlugs?: readonly string[];
}

export interface Faq extends ContentRecord {
  readonly question: string;
  readonly answer: string;
}

export interface InstructorProfile extends ContentRecord {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly bio: string;
  readonly qualifications: readonly string[];
  readonly contentSource: "client-supplied";
  readonly introductionHeading: string;
  readonly biography: readonly string[];
  readonly languages: readonly string[];
  readonly teachingPhilosophy: readonly string[];
  readonly closingStatement: string;
  readonly supportingPhotoSlugs: readonly string[];
  readonly certificationLogoSlug?: string;
  readonly credentialVerification: Readonly<Record<"identity" | "owsi" | "currentStatus" | "idc" | "specialty" | "efr", "pending" | "verified">>;
  readonly mediaRightsStatus: "pending" | "verified";
  readonly trademarkAuthorization: "pending" | "verified";
  readonly portraitSlug?: string;
}

export interface CustomerTestimonial extends ContentRecord {
  readonly quote: string;
  readonly attribution: string;
  readonly rating?: number;
  readonly portraitSlug?: string;
  readonly sourceName?: string;
  readonly sourceUrl?: string;
  readonly reviewDate?: string;
}
