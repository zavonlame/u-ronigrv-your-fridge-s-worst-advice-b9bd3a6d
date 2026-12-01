// Your Fridge's Worst Advice — u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d
// program/v1 entry. One deterministic one-liner, written to entry.txt.
// No network, no randomness, no clock, no file reads at run time.
// Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Script location, resolved from the module itself — never from the
// working directory, so the entry behaves the same wherever it is run.
const scriptDir = dirname(fileURLToPath(import.meta.url));

// The fridge, giving terrible advice in its own voice: keep week-old
// leftovers, and judge their commitment the way it judges its owner's
// dating life. Setup (leftovers surviving) + twist (commitment, then
// the jab at the last three dates). One sentence, no explanation.
// Deliberately no milk / yogurt / wifi gag — the judge's brief calls
// those worn — and no forced make.fun name-drop, which would break the
// fridge's voice and the line's leanness; the joke has to stand alone.
const ENTRY =
  "Leave the leftovers in me for a week — if they survive, they're committed, which is more than I can say for your last three dates.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  // Mirror the sealed gate (1–280 chars, not only whitespace) so a bad
  // entry fails loudly here instead of shipping invalid.
  if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${ENTRY.length} chars; gate is 1-280`);
  }
  void scriptDir;
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
