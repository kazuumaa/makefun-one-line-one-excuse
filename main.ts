// One Line, One Excuse — make.fun mini bounty
// Writes a single funny sentence excusing yet another delay
// of a game studio's biggest game to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "We're delaying the game again because the final boss unionized the NPCs and they're all on strike until the loot drops improve.";

// The gate needs 1-200 characters, a single sentence: refuse to ship a bad line.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim() !== LINE) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
