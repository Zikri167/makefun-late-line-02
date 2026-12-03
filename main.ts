import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "output");

const badgeTime = "9:00";
const arrivalTime = "9:09";
const line =
  "My badge tapped in at " +
  badgeTime +
  "; I arrived at " +
  arrivalTime +
  " to find out who'd been me.";

function saveEntry(targetDir: string): void {
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), line + "\n", "utf8");
}

let saved = false;

try {
  saveEntry("/output");
  saved = true;
} catch {
  // The shared output mount may be absent outside the judge sandbox.
}

try {
  saveEntry(outDir);
  saved = true;
} catch {
  // The program folder may be mounted read-only in the judge sandbox.
}

if (!saved) {
  throw new Error("could not write entry.txt to any output folder");
}
