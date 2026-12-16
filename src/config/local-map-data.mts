import type { ContentApproval } from "../types/content.ts";

// The browser only receives local paths and public attribution. Approval is
// checked in the Node-only release validator, never inferred by rendering.
export const localMap = {
  status: "local" as const,
  sourceUrl: "https://overpass-api.de/api/interpreter",
  license: "ODbL-1.0",
  attribution: "© OpenStreetMap contributors",
  files: {
    land: "/map-data/tangalle/land.geojson",
    roads: "/map-data/tangalle/roads.geojson",
    places: "/map-data/tangalle/places.geojson",
    metadata: "/map-data/tangalle/metadata.json",
    license: "/map-data/tangalle/LICENSE.txt",
  },
  approval: { status: "draft" } as ContentApproval,
} as const;

export type LocalMapConfig = {
  readonly status: "local";
  readonly sourceUrl: string;
  readonly license: string;
  readonly attribution: string;
  readonly files: Readonly<Record<"land" | "roads" | "places" | "metadata" | "license", string>>;
  readonly approval: ContentApproval;
};
