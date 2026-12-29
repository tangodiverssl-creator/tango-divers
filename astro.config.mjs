import { defineConfig, fontProviders } from "astro/config";

const latinFont = (packageName, fileName) =>
  `./node_modules/@fontsource-variable/${packageName}/files/${fileName}-latin-wght-normal.woff2`;

export default defineConfig({
  site: "https://tangodivers.com",
  trailingSlash: "never",
  build: { format: "file" },
  prefetch: { defaultStrategy: "hover", prefetchAll: true },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Source Serif 4",
      cssVariable: "--font-heading",
      fallbacks: ["Georgia", "serif"],
      options: {
        variants: [{ src: [latinFont("source-serif-4", "source-serif-4")], weight: "200 900", style: "normal" }],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Figtree",
      cssVariable: "--font-body",
      fallbacks: ["Arial", "sans-serif"],
      options: {
        variants: [{ src: [latinFont("figtree", "figtree")], weight: "300 900", style: "normal" }],
      },
    },
  ],
  // Scripts stay in external files so the Content-Security-Policy can forbid inline ones.
  vite: { build: { assetsInlineLimit: 0 } },
});
