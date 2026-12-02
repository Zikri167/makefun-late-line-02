import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One-line excuse for being late to work: waking up kept the schedule,
// getting up is the part that clocked in late.
const line = "Sorry, I woke up on time — getting up clocked in late.";

const chars = [...line].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("entry.txt does not match the intended line");
}
console.log(`wrote ${[...written].length} characters to /output/entry.txt`);
