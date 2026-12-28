import os from "node:os";
import { execSync } from "node:child_process";

function tryCommand(cmd) {
  try {
    return execSync(cmd, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
}

export function collectSystemDiagnostics() {
  const totalMemGb = (os.totalmem() / 1024 ** 3).toFixed(1);
  const freeMemGb = (os.freemem() / 1024 ** 3).toFixed(1);

  return {
    node: process.version,
    platform: `${os.platform()} (${os.arch()})`,
    cpus: os.cpus().length,
    memory: `${freeMemGb} GB free / ${totalMemGb} GB total`,
    git: tryCommand("git --version") ?? "not installed",
    npm: tryCommand("npm --version") ?? "not installed",
  };
}
