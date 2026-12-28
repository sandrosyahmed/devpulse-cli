import test from "node:test";
import assert from "node:assert/strict";
import { diffEnvKeys, parseEnvKeys } from "../src/env-check.mjs";
import { collectSystemDiagnostics } from "../src/doctor.mjs";

test("parseEnvKeys ignores comments and blank lines", () => {
  const keys = parseEnvKeys(`
    # comment
    API_URL=https://example.com
    PORT=3000
    INVALID LINE
  `);
  assert.deepEqual([...keys], ["API_URL", "PORT"]);
});

test("diffEnvKeys identifies missing and extra keys", () => {
  const res = diffEnvKeys(
    "DATABASE_URL=\nAPI_KEY=\nPORT=3000\n",
    "DATABASE_URL=postgres://local\nPORT=3000\nDEBUG=true\n",
  );
  assert.equal(res.ok, false);
  assert.deepEqual(res.missing, ["API_KEY"]);
  assert.deepEqual(res.extra, ["DEBUG"]);
});

test("collectSystemDiagnostics returns runtime metadata", () => {
  const diag = collectSystemDiagnostics();
  assert.ok(diag.node.startsWith("v"));
  assert.ok(diag.cpus >= 1);
});
