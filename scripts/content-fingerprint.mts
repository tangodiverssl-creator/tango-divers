import { sitePages } from "../src/content/pages.mts";
import { calculatePublicationFingerprint } from "../src/content/publication-fingerprint.mts";
import { publicationRecords, type PublicationRecords } from "../src/content/records.mts";
import { siteAssets, calculateSiteAssetFingerprint } from "../src/content/site-assets.mts";
import { calculateGalleryMediaApprovalFingerprint } from "../src/content/gallery-validation.mts";

try {
  const identifier = process.argv[2];
  if (!identifier) throw new Error("Provide a route path or collection/slug.");

  const [collectionName] = identifier.split("/");
  if (collectionName === "siteAssets") {
    const entry = Object.entries(siteAssets).find(([name]) => `siteAssets/${name}` === identifier);
    if (!entry) throw new Error(`No site asset found for ${identifier}.`);
    console.log(calculateSiteAssetFingerprint(entry[0], entry[1]));
  } else if (collectionName === "galleryMediaBytes") {
    const media = publicationRecords.galleryMedia.find((candidate) => `galleryMediaBytes/${candidate.slug}` === identifier);
    if (!media) throw new Error(`No gallery media found for ${identifier}.`);
    console.log(calculateGalleryMediaApprovalFingerprint(media));
  } else {
  const page = Object.entries(sitePages).find(([pathname]) => pathname === identifier)?.[1];
  const record = page ?? Object.entries<PublicationRecords[keyof PublicationRecords]>(publicationRecords)
    .find(([name]) => name === collectionName)?.[1]
    .find((candidate) => `${collectionName}/${candidate.slug}` === identifier);
  if (!record) throw new Error(`No publication content found for ${identifier}.`);
  console.log(calculatePublicationFingerprint(identifier, record));
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
