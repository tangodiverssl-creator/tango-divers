import { defineCollection, reference } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

// The single definition of every content type. To move content to a CMS or a
// database later, change a collection's loader and keep its schema.

// False until Tango Divers has checked the record. Blocks production builds.
const confirmed = z.boolean();
const level = z.enum(["Beginner", "Intermediate", "Advanced", "Extended"]);

// Lists show in the order they are written in the file.
const orderedList = (path: string) =>
  file(path, {
    parser: (text) =>
      (JSON.parse(text) as Record<string, unknown>[]).map((record, order) => ({ ...record, id: String(record["id"]), order })),
  });
const json = (folder: string) => glob({ pattern: "*.json", base: `./src/content/${folder}` });
const singleRecord = (path: string) =>
  file(path, { parser: (text) => ({ main: JSON.parse(text) as Record<string, unknown> }) });

const business = defineCollection({
  loader: singleRecord("src/content/business.json"),
  schema: z.object({
    confirmed,
    name: z.string(),
    locality: z.string(),
    region: z.string(),
    country: z.string(),
    countryCode: z.string().length(2),
    phone: z.string().regex(/^\+\d+$/),
    phoneDisplay: z.string(),
    whatsapp: z.string().regex(/^[1-9]\d+$/, "Digits only, starting with the country code"),
    email: z.email(),
    latitude: z.number(),
    longitude: z.number(),
    directionsUrl: z.url(),
    social: z.array(z.object({ label: z.string(), url: z.url() })),
  }),
});

const instructor = defineCollection({
  loader: singleRecord("src/content/instructor.json"),
  schema: ({ image }) =>
    z.object({
      confirmed,
      name: z.string(),
      shortName: z.string(),
      role: z.string(),
      portrait: image(),
      portraitAlt: z.string(),
      quote: z.string(),
      biography: z.array(z.string()),
      qualifications: z.array(z.string()),
      languages: z.array(z.string()),
    }),
});

const pages = defineCollection({
  loader: json("pages"),
  schema: z.object({
    confirmed,
    title: z.string().max(65),
    description: z.string().max(165),
    heading: z.string(),
    intro: z.string(),
    sections: z.record(z.string(), z.object({ heading: z.string(), text: z.string() })),
  }),
});

const packages = defineCollection({
  loader: json("packages"),
  schema: ({ image }) =>
    z.object({
      confirmed,
      order: z.number().int(),
      name: z.string(),
      description: z.string(),
      level,
      durationMinutes: z.number().int().positive(),
      locationCount: z.number().int().positive(),
      sites: z.array(reference("sites")),
      // null shows "Ask for price".
      priceUsd: z.number().positive().nullable(),
      priceLkr: z.number().positive().nullable(),
      includes: z.array(z.string()),
      photo: image(),
      photoAlt: z.string(),
    }),
});

const sites = defineCollection({
  loader: json("sites"),
  schema: z.object({
    confirmed,
    name: z.string(),
    minDepth: z.number().nonnegative(),
    maxDepth: z.number().positive(),
    level,
    latitude: z.number(),
    longitude: z.number(),
    description: z.string().nullable(),
    photos: z.array(reference("gallery")),
  }),
});

const gallery = defineCollection({
  loader: orderedList("src/content/gallery.json"),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      category: z.enum(["underwater", "marine-life", "diving", "equipment"]),
      title: z.string(),
      alt: z.string(),
      // Licensed stock rather than a real Tango Divers trip.
      stock: z.boolean(),
      photo: image(),
      // File name in src/assets/video. The photo is then its poster.
      video: z.string().optional(),
    }),
});

const faqs = defineCollection({
  loader: orderedList("src/content/faqs.json"),
  schema: z.object({
    order: z.number(),
    pages: z.array(z.enum(["home", "about", "contact"])),
    question: z.string(),
    answer: z.string(),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/legal" }),
  schema: z.object({ confirmed, title: z.string(), description: z.string() }),
});

export const collections = { business, instructor, pages, packages, sites, gallery, faqs, legal };
