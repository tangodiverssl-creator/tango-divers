import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { resolveBuildTarget } from "../src/config/deployment.mts";
import { assertLaunchReady } from "../src/content/launch-readiness.mts";

const buildRequest = process.argv[2] ?? "";
const require = createRequire(import.meta.url);

try {
  const buildTarget = resolveBuildTarget(buildRequest, process.env);
  if (buildTarget === "release") {
    assertLaunchReady();
    console.log("Production content approval passed.");
  }

  console.log(`Building Tango Divers for ${buildTarget}.`);
  const build = spawnSync(process.execPath, [require.resolve("next/dist/bin/next"), "build"], {
    env: { ...process.env, TANGO_BUILD_REQUEST: buildRequest },
    stdio: "inherit",
  });
  if (build.error) throw build.error;
  if (build.signal) throw new Error(`Next.js build terminated by ${build.signal}.`);
  process.exitCode = build.status ?? 1;
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
