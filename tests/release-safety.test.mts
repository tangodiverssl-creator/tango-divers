import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveBuildTarget } from "../src/config/deployment.mts";

const authorizedCommit = "a".repeat(40);
const previewSignals = { VERCEL: "1", VERCEL_ENV: "preview", VERCEL_TARGET_ENV: "preview" };
const productionSignals = {
  VERCEL: "1",
  VERCEL_ENV: "production",
  VERCEL_TARGET_ENV: "production",
  VERCEL_GIT_COMMIT_SHA: authorizedCommit,
};

test("local QA and Vercel preview have separate build modes", () => {
  assert.equal(resolveBuildTarget("qa", {}), "local-qa");
  assert.equal(resolveBuildTarget("qa", { NODE_ENV: "production" }), "local-qa");
  assert.equal(resolveBuildTarget("vercel", previewSignals), "preview");
  assert.throws(() => resolveBuildTarget("qa", previewSignals), /build:vercel/);
});

test("missing deployment signals stop hosted builds instead of falling back to QA", () => {
  assert.throws(() => resolveBuildTarget("vercel", {}), /require VERCEL=1/);
  assert.throws(() => resolveBuildTarget("release", {}), /require VERCEL=1/);
  assert.throws(() => resolveBuildTarget("qa", { VERCEL: "1" }), /require VERCEL=1/);
  assert.throws(
    () => resolveBuildTarget("vercel", { ...productionSignals, VERCEL_TARGET_ENV: undefined }),
    /require VERCEL=1/,
  );
});

test("conflicting and invalid deployment signals fail closed", () => {
  assert.throws(
    () => resolveBuildTarget("vercel", { ...productionSignals, VERCEL_TARGET_ENV: "preview" }),
    /must agree/,
  );
  assert.throws(
    () => resolveBuildTarget("vercel", { ...previewSignals, VERCEL_ENV: "staging", VERCEL_TARGET_ENV: "staging" }),
    /must agree/,
  );
  assert.throws(
    () => resolveBuildTarget("vercel", { ...previewSignals, NODE_ENV: "development" }),
    /NODE_ENV=production/,
  );
  assert.throws(() => resolveBuildTarget("unexpected", productionSignals), /Unknown build request/);
});

test("a public release requires explicit authorization for the deployed Git revision", () => {
  assert.throws(() => resolveBuildTarget("qa", productionSignals), /build:vercel/);
  assert.throws(() => resolveBuildTarget("release", previewSignals), /only allowed in Production/);
  assert.throws(
    () => resolveBuildTarget("vercel", { ...previewSignals, TANGO_RELEASE_COMMIT: authorizedCommit }),
    /only allowed in Production/,
  );
  assert.throws(() => resolveBuildTarget("vercel", productionSignals), /requires TANGO_RELEASE_COMMIT/);
  assert.throws(
    () => resolveBuildTarget("release", { ...productionSignals, TANGO_RELEASE_COMMIT: "not-a-sha" }),
    /requires TANGO_RELEASE_COMMIT/,
  );
  for (const deployedCommit of [undefined, "invalid", "b".repeat(40)]) {
    assert.throws(
      () => resolveBuildTarget("release", {
        ...productionSignals, VERCEL_GIT_COMMIT_SHA: deployedCommit, TANGO_RELEASE_COMMIT: authorizedCommit,
      }),
      /must match/,
    );
  }
});

test("matching authorization selects the release path for both release commands", () => {
  const environment = { ...productionSignals, TANGO_RELEASE_COMMIT: authorizedCommit };
  assert.equal(resolveBuildTarget("vercel", environment), "release");
  assert.equal(resolveBuildTarget("release", environment), "release");
  assert.throws(() => resolveBuildTarget("qa", environment), /build:vercel/);
});
