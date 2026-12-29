// The only module that reads content. Pages and components ask for records here,
// so a CMS or database can replace the JSON files without touching the interface.
import { getCollection, getEntries, getEntry, type CollectionEntry } from "astro:content";

export type Business = CollectionEntry<"business">["data"];
export type DivePackage = CollectionEntry<"packages">;
export type DiveSite = CollectionEntry<"sites">;
export type GalleryItem = CollectionEntry<"gallery">;
export type Faq = CollectionEntry<"faqs">["data"];

/** Everything except a production build: shows draft labels and blocks indexing. */
export const isPreview = import.meta.env.MODE !== "production";

export async function getBusiness() {
  return (await getEntry("business", "main"))!.data;
}

export async function getInstructor() {
  return (await getEntry("instructor", "main"))!.data;
}

export async function getPage(id: string) {
  const page = await getEntry("pages", id);
  if (!page) throw new Error(`Missing content for page "${id}"`);
  return {
    ...page.data,
    section(name: string) {
      const section = page.data.sections[name];
      if (!section) throw new Error(`Missing section "${name}" on page "${id}"`);
      return section;
    },
  };
}

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;

export async function getPackages() {
  return (await getCollection("packages")).sort(byOrder);
}

export async function getSites() {
  return (await getCollection("sites")).sort((a, b) => a.data.maxDepth - b.data.maxDepth || a.data.minDepth - b.data.minDepth);
}

export function getPackageSites(divePackage: DivePackage) {
  return getEntries(divePackage.data.sites);
}

export function getSitePhotos(site: DiveSite) {
  return getEntries(site.data.photos);
}

export async function getGallery() {
  return (await getCollection("gallery")).sort(byOrder);
}

export async function getFaqs(page: Faq["pages"][number]) {
  return (await getCollection("faqs", ({ data }) => data.pages.includes(page))).sort(byOrder).map(({ data }) => data);
}

export function getLegalPages() {
  return getCollection("legal");
}
