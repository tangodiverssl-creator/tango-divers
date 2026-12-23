import { aboutSafetyMedia } from "../config/media.mts";
import type { Faq, GalleryMedia, InstructorProfile } from "../types/content.ts";

// Client-provided wording is retained as draft. Credentials and media rights remain unverified.
export const featuredInstructor: InstructorProfile = {
  id: "chamindu-madushanka",
  slug: "chamindu-madushanka",
  name: "R.M. Chamindu Madushanka",
  role: "PADI Open Water Scuba Instructor (OWSI)",
  contentSource: "client-supplied",
  introductionHeading: "Welcome to my underwater world!",
  biography: [
    "I am Chamindu Madushanka, a passionate PADI Open Water Scuba Instructor based in Sri Lanka.",
    "Scuba diving is more than just a profession to me. It is my passion. I enjoy introducing people to the beauty of the underwater world and helping them become confident and responsible divers.",
  ],
  bio: "I am Chamindu Madushanka, a passionate PADI Open Water Scuba Instructor based in Sri Lanka.",
  qualifications: ["PADI Open Water Scuba Instructor (OWSI)", "PADI Instructor Development Course (IDC) Graduate", "Specialty Instructor Ratings", "Emergency First Response (EFR) / First Aid Qualification"],
  languages: ["English", "Sinhala"],
  teachingPhilosophy: [
    "My priority is to provide a safe, enjoyable, and professional learning experience for every student.",
    "I believe every diver should develop confidence, respect the ocean, and understand the importance of responsible diving practices.",
  ],
  closingStatement: "Explore the Ocean. Discover a New World. Dive with Confidence.",
  portraitSlug: "instructor-portrait",
  supportingPhotoSlugs: ["instructor-underwater", "instructor-teaching", "instructor-preparation"],
  certificationLogoSlug: "instructor-padi-logo",
  credentialVerification: { identity: "pending", owsi: "pending", currentStatus: "pending", idc: "pending", specialty: "pending", efr: "pending" },
  mediaRightsStatus: "pending",
  trademarkAuthorization: "pending",
  approval: { status: "draft" },
};

export interface AboutSafetyPageContent {
  readonly heroHeading: string;
  readonly heroDescription: string;
  readonly businessHeading: string;
  readonly businessParagraphs: readonly string[];
  readonly safetyHeading: string;
  readonly safetyIntroduction: string;
  readonly safetyTopics: readonly { readonly title: string; readonly detail: string }[];
  readonly equipmentHeading: string;
  readonly equipmentParagraphs: readonly string[];
  readonly faqHeading: string;
  readonly enquiryHeading: string;
  readonly enquiryDescription: string;
  readonly heroMediaSlug: string;
  readonly heroMobileMediaSlug: string;
  readonly storyMediaSlug: string;
  readonly safetyMediaSlug: string;
  readonly equipmentMediaSlug: string;
  readonly instructorId: string;
  readonly faqSlugs: readonly string[];
}

export const aboutSafetyPageContent: AboutSafetyPageContent = {
  heroHeading: "Dive with a deeper sense of discovery.",
  heroDescription: "Get to know the people and approach behind Tango Divers in Tangalle, Sri Lanka.",
  businessHeading: "A closer look at Tango Divers.",
  businessParagraphs: ["Tango Divers is based in Tangalle, Sri Lanka. Connect with the team to discuss your diving experience and the options currently available."],
  safetyHeading: "Before entering the water.",
  safetyIntroduction: "Every diving experience depends on individual circumstances and conditions. Ask the team about the arrangements for your selected experience before making plans.",
  safetyTopics: [
    { title: "Before your dive.", detail: "Share your diving experience and questions with Tango Divers. Confirm the requirements for your selected experience before arranging a dive." },
    { title: "Equipment preparation.", detail: "Ask what equipment is included, what to bring and how to prepare for your selected experience." },
    { title: "Diver readiness and supervision.", detail: "Discuss your experience level and any concerns with the team. Ask how readiness and supervision are handled for the experience you are considering." },
    { title: "Weather and sea conditions.", detail: "Contact Tango Divers about current conditions and the applicable rescheduling or cancellation arrangements." },
    { title: "Emergency preparedness.", detail: "Ask the team about the emergency arrangements relevant to your selected diving experience before making plans." },
  ],
  equipmentHeading: "Prepare for the experience.",
  equipmentParagraphs: ["Scuba experiences may involve a mask, fins, buoyancy equipment, regulator and compressed-air cylinder. Confirm the equipment required for your selected experience with Tango Divers.", "Ask what is included, what you should bring and how equipment is prepared. You can also ask the team about maintenance practices and relevant emergency equipment arrangements."],
  faqHeading: "Questions before you dive.",
  enquiryHeading: "Ready to talk about diving?",
  enquiryDescription: "Tell Tango Divers about your experience level and what you hope to explore.",
  heroMediaSlug: "about-hero-desktop",
  heroMobileMediaSlug: "about-hero-mobile",
  storyMediaSlug: "gallery-underwater-03",
  safetyMediaSlug: "about-safety-preparation",
  equipmentMediaSlug: "about-equipment",
  instructorId: featuredInstructor.id,
  faqSlugs: ["about-experience", "about-certification", "about-equipment", "about-conditions"],
};

export const aboutSafetyFaqs: readonly Faq[] = [
  { slug: "about-experience", question: "Can I enquire without previous diving experience?", answer: "Yes. Contact Tango Divers to discuss your experience level and ask which options may be available.", approval: { status: "draft" } },
  { slug: "about-certification", question: "Do I need a diving certification?", answer: "Requirements depend on the selected experience. Confirm eligibility with Tango Divers before arranging a dive.", approval: { status: "draft" } },
  { slug: "about-equipment", question: "What equipment should I bring?", answer: "Ask the team for the preparation details and inclusions for the experience you select.", approval: { status: "draft" } },
  { slug: "about-conditions", question: "What if sea conditions change?", answer: "Contact Tango Divers to confirm current arrangements and the applicable rescheduling or cancellation terms.", approval: { status: "draft" } },
];

function reservedPhoto(slug: string, title: string, source: `/media/${string}`): GalleryMedia {
  return { slug, title, source, kind: "photo", alt: "Description pending inspection of the original photograph", rights: { status: "pending" }, mediaApproval: { status: "draft" }, approval: { status: "draft" } };
}

const pendingStockRights = { status: "pending" } as const;
const draftStockApproval = { status: "draft" } as const;
function stockPhoto(slug: string, title: string, alt: string, source: `/media/${string}`, dimensions: { width: number; height: number }, platform: "Unsplash" | "Pexels", sourcePageUrl: string, creator: string, originalFilename: string): GalleryMedia {
  return { slug, title, alt, source, dimensions, kind: "photo", demonstration: true,
    stockProvenance: { platform, sourcePageUrl, creator, licenseUrl: platform === "Unsplash" ? "https://unsplash.com/license" : "https://www.pexels.com/license/", downloadDate: "2026-12-23", originalFilename,
      usageRestrictions: "Illustrative stock media; person, property and trademark rights require review before publication. No implied Tango Divers endorsement or location claim.", attributionRequired: false, temporary: true },
    rights: pendingStockRights, mediaApproval: draftStockApproval, approval: draftStockApproval };
}

export const aboutSafetyMediaRecords: readonly GalleryMedia[] = [
  stockPhoto("about-hero-desktop", "Diver beneath the surface", "Silhouette of a scuba diver beneath sunlight in blue water.", aboutSafetyMedia.heroDesktop, { width: 1920, height: 1080 }, "Unsplash", "https://unsplash.com/photos/diver-silhouetted-against-the-bright-sunlit-ocean-surface-s98ad9AELPo", "Kemp Fuller", "photo-1784905427382-ca82d3ff3a97.jpg"),
  stockPhoto("about-hero-mobile", "Diver beneath the surface, mobile crop", "Silhouette of a scuba diver beneath sunlight in blue water.", aboutSafetyMedia.heroMobile, { width: 1080, height: 1440 }, "Unsplash", "https://unsplash.com/photos/diver-silhouetted-against-the-bright-sunlit-ocean-surface-s98ad9AELPo", "Kemp Fuller", "photo-1784905427382-ca82d3ff3a97.jpg"),
  stockPhoto("about-safety-preparation", "Scuba preparation on a boat", "Person handling a rope beside scuba cylinders on a boat.", aboutSafetyMedia.safety, { width: 1200, height: 1500 }, "Pexels", "https://www.pexels.com/photo/scuba-diving-preparation-on-boat-in-thailand-34118369/", "Mido Makasardi", "pexels-mjlo-34118369.jpg"),
  stockPhoto("about-equipment", "Scuba equipment", "Scuba buoyancy equipment, regulator and accessories arranged beside a window.", aboutSafetyMedia.equipment, { width: 1200, height: 1500 }, "Pexels", "https://www.pexels.com/photo/scuba-diving-equipment-on-a-boat-28399435/", "Hilmi Işılak", "pexels-hilmiisilak-28399435.jpg"),
  { slug: "instructor-portrait", title: "Chamindu portrait", source: aboutSafetyMedia.instructor.portrait,
    kind: "photo", contentSource: "client-supplied", dimensions: { width: 960, height: 1280 },
    alt: "R.M. Chamindu Madushanka seated by the sea, wearing sunglasses.",
    rights: { status: "pending" }, mediaApproval: { status: "draft" }, approval: { status: "draft" } },
  reservedPhoto("instructor-underwater", "Chamindu underwater photograph", aboutSafetyMedia.instructor.underwater),
  reservedPhoto("instructor-teaching", "Chamindu teaching photograph", aboutSafetyMedia.instructor.teaching),
  reservedPhoto("instructor-preparation", "Chamindu preparation photograph", aboutSafetyMedia.instructor.preparation),
  reservedPhoto("instructor-padi-logo", "Official PADI logo pending authorization", aboutSafetyMedia.padiLogo),
];
