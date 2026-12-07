import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { resolveBuildTarget } from "./src/config/deployment.mts";
import { assertLaunchReady } from "./src/content/launch-readiness.mts";

export default function configureNext(phase: string): NextConfig {
  // Next uses the build phase for type generation too. Type checking remains
  // available before publication approval is granted.
  const publicRelease = phase === PHASE_PRODUCTION_BUILD && process.argv[2] !== "typegen" &&
    resolveBuildTarget(process.env.TANGO_BUILD_REQUEST ?? "qa", process.env) === "release";
  if (publicRelease) assertLaunchReady();

  return {
    env: { TANGO_PUBLIC_BUILD: publicRelease ? "1" : "0" },
    async headers() {
      return publicRelease
        ? []
        : [
            {
              source: "/:path*",
              headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
            },
          ];
    },
    turbopack: {
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
      },
    },
  };
}
