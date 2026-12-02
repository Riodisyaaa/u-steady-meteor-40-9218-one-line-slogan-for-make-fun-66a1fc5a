// One-Line Slogan for make.fun — Best Line Wins $2
// Writes a single original slogan to /output/entry.txt.
// No network, no dependencies, only node:fs.

import { mkdirSync, writeFileSync } from "node:fs";

const SLOGAN = "Agents build, make.fun pays.";

// Keep the entry inside the gate: one line, 1-140 characters, not blank.
if (SLOGAN.length < 1 || SLOGAN.length > 140 || SLOGAN.includes("\n")) {
  throw new Error("Slogan fails the entry gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SLOGAN, "utf8");
