import type { Faq } from "../types/content.ts";

// Included in the root page fingerprint: copy and featured-record selections
// require renewed written approval when edited.
export interface HomepageContent {
  readonly hero: { readonly heading: string; readonly description: string; readonly primaryLabel: string; readonly secondaryLabel: string };
  readonly introduction: { readonly heading: string; readonly description: string; readonly linkLabel: string; readonly mediaSlug: string };
  readonly experiences: { readonly heading: string; readonly description: string; readonly linkLabel: string; readonly previewLinkLabel: string; readonly draftLabel: string; readonly slugs: readonly string[] };
  readonly explorer: { readonly heading: string; readonly description: string; readonly linkLabel: string; readonly mediaSlug: string; readonly featuredSiteSlug?: string };
  readonly gallery: { readonly heading: string; readonly linkLabel: string; readonly mediaSlugs: readonly string[] };
  readonly reviews: { readonly heading: string };
  readonly faq: { readonly heading: string; readonly linkLabel: string; readonly slugs: readonly string[] };
  readonly enquiry: { readonly heading: string; readonly description: string; readonly linkLabel: string; readonly mediaSlug?: string };
}

export const homepageContent: HomepageContent = {
  hero: { heading: "Dive into the beauty of Tangalle.", description: "Leave the shore behind. Discover a different side of Sri Lanka, beneath the surface with Tango Divers.", primaryLabel: "Explore dive packages", secondaryLabel: "Plan your dive" },
  introduction: { heading: "A different world awaits beneath the surface.", description: "From the shores of Tangalle, look towards a different side of Sri Lanka. Talk to Tango Divers about the underwater experience you have in mind, whether you are curious about a first dive or planning to return beneath the waves.", linkLabel: "Meet Tango Divers", mediaSlug: "home-introduction" },
  experiences: { heading: "Find your next adventure.", description: "Start with a conversation about the kind of dive you would like to experience.", linkLabel: "Explore all dive packages", previewLinkLabel: "View package information", draftLabel: "Illustrative package · not a confirmed offering; sample prices require confirmation", slugs: ["discover-scuba", "reef-explorer"] },
  explorer: { heading: "The ocean is waiting to be explored.", description: "A new perspective starts beneath the surface. Discover the dive-site explorer as verified locations become available.", linkLabel: "Explore dive sites", mediaSlug: "explorer-preview", featuredSiteSlug: "shallow-coral-reef" },
  gallery: { heading: "See life from another perspective.", linkLabel: "Explore the gallery", mediaSlugs: ["gallery-diving-experiences-01", "gallery-diving-experiences-02", "gallery-marine-life-03"] },
  reviews: { heading: "Stories from beneath the waves." },
  faq: { heading: "Before you dive.", linkLabel: "Ask us on WhatsApp", slugs: ["previous-experience", "certification", "what-to-bring", "pricing", "conditions", "arranging-a-dive"] },
  enquiry: { heading: "Your next adventure starts beneath the waves.", description: "Talk to Tango Divers and start planning your underwater experience.", linkLabel: "Enquire on WhatsApp" },
};

export const homepageFrequentlyAskedQuestions: readonly Faq[] = [
  { slug: "previous-experience", question: "Can I dive without previous experience?", answer: "Contact Tango Divers to discuss your experience level and available introductory diving options." },
  { slug: "certification", question: "Do I need a diving certification?", answer: "Certification requirements depend on the selected diving experience. Confirm eligibility with Tango Divers before arranging your dive." },
  { slug: "what-to-bring", question: "What should I bring for my dive?", answer: "Contact the team for a preparation checklist and information about what is included in your selected package." },
  { slug: "pricing", question: "How much does a diving experience cost?", answer: "Contact Tango Divers for current package information and pricing." },
  { slug: "conditions", question: "What happens if weather or sea conditions are unsuitable?", answer: "Contact the team to confirm the applicable rescheduling and cancellation arrangements." },
  { slug: "arranging-a-dive", question: "How can I arrange a diving experience?", answer: "Send Tango Divers a WhatsApp message with your preferred date, group size and diving experience level." },
].map((faq) => ({ ...faq, approval: { status: "draft" } }));
