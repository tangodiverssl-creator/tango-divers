type BuildTarget = "local-qa" | "preview" | "release";

const gitCommitPattern = /^[a-f0-9]{40}$/;

export function resolveBuildTarget(
  buildRequest: string,
  environment: Readonly<Record<string, string | undefined>>,
): BuildTarget {
  const {
    NODE_ENV: nodeEnvironment,
    VERCEL: vercel,
    VERCEL_ENV: vercelEnvironment,
    VERCEL_TARGET_ENV: vercelTarget,
    VERCEL_GIT_COMMIT_SHA: deployedCommit,
    TANGO_RELEASE_COMMIT: authorizedCommit,
  } = environment;

  if (buildRequest !== "qa" && buildRequest !== "vercel" && buildRequest !== "release") {
    throw new Error("Unknown build request. Use a documented npm build command.");
  }
  if (nodeEnvironment !== undefined && nodeEnvironment !== "production") {
    throw new Error("An optimized build requires NODE_ENV=production or an unset NODE_ENV.");
  }

  const hasDeploymentSignals = [vercel, vercelEnvironment, vercelTarget, deployedCommit, authorizedCommit]
    .some((signal) => signal !== undefined);
  if (buildRequest === "qa" && !hasDeploymentSignals) return "local-qa";
  if (vercel !== "1" || !vercelEnvironment || !vercelTarget) {
    throw new Error("Vercel builds require VERCEL=1, VERCEL_ENV and VERCEL_TARGET_ENV.");
  }
  if (vercelEnvironment !== vercelTarget ||
      (vercelEnvironment !== "preview" && vercelEnvironment !== "production")) {
    throw new Error("Vercel environment and target must agree on preview or production.");
  }
  if (buildRequest === "qa") {
    throw new Error("Use npm run build:vercel for hosted builds. npm run build is for local QA.");
  }
  if (vercelEnvironment === "preview") {
    if (buildRequest === "release" || authorizedCommit !== undefined) {
      throw new Error("Release requests and TANGO_RELEASE_COMMIT are only allowed in Production.");
    }
    return "preview";
  }

  if (!authorizedCommit || !gitCommitPattern.test(authorizedCommit)) {
    throw new Error("Production requires TANGO_RELEASE_COMMIT with the authorized 40-character Git SHA.");
  }
  if (!deployedCommit || !gitCommitPattern.test(deployedCommit) || deployedCommit !== authorizedCommit) {
    throw new Error("VERCEL_GIT_COMMIT_SHA must match the authorized TANGO_RELEASE_COMMIT.");
  }
  return "release";
}

// Next inlines this value from next.config.ts into the built metadata.
export function isPublicBuild(): boolean {
  return process.env.TANGO_PUBLIC_BUILD === "1";
}
