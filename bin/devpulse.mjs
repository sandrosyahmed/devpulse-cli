#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { collectSystemDiagnostics } from "../src/doctor.mjs";
import { diffEnvKeys } from "../src/env-check.mjs";

const command = process.argv[2] ?? "doctor";

if (command === "--help" || command === "-h") {
  console.log(`devpulse-cli — Zero-dependency developer diagnostics

Usage:
  devpulse doctor       Check Node, Git, npm, CPU, and memory status
  devpulse env-check    Compare .env against .env.example in current directory
`);
  process.exit(0);
}

if (command === "doctor") {
  const info = collectSystemDiagnostics();
  console.log("\nDevPulse Doctor\n---------------");
  for (const [key, value] of Object.entries(info)) {
    console.log(`${key.padEnd(10)}: ${value}`);
  }
  console.log("");
  process.exit(0);
}

if (command === "env-check") {
  const cwd = process.cwd();
  const examplePath = path.join(cwd, ".env.example");
  const envPath = path.join(cwd, ".env");

  if (!fs.existsSync(examplePath)) {
    console.error("No .env.example found in", cwd);
    process.exit(1);
  }

  const exampleContent = fs.readFileSync(examplePath, "utf8");
  const actualContent = fs.existsSync(envPath)
    ? fs.readFileSync(envPath, "utf8")
    : "";

  const report = diffEnvKeys(exampleContent, actualContent);
  console.log(
    `Checked ${report.expectedCount} expected keys (${report.presentCount} present).`,
  );
  if (report.missing.length > 0) {
    console.error("Missing keys:", report.missing.join(", "));
    process.exit(1);
  }
  if (report.extra.length > 0) {
    console.log("Extra keys:", report.extra.join(", "));
  }
  console.log("All required environment keys are present.");
  process.exit(0);
}

console.error(`Unknown command: ${command}. Run 'devpulse --help'.`);
process.exit(1);
