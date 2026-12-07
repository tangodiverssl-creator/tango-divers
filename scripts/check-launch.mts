import { assertLaunchReady } from "../src/content/launch-readiness.mts";

try {
  assertLaunchReady();
  console.log("Production content approval passed.");
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
