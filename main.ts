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

saveEntry(outDir);

try {
  saveEntry("/output");
} catch {
  // The shared output mount is optional outside the judge sandbox.
}
