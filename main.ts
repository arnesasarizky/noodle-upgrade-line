// One Instant Noodle Pack, One Genius Upgrade
// Writes the single best upgrade — one soft egg — to <output>/entry.txt.
// Node 22+, standard library only. Deterministic: two runs are byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Crack one egg into the simmering noodles, lid on for sixty seconds — the yolk turns the broth silk and gold and the 30-cent pack tastes like a hawker stall at midnight.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars}`);
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
selfCheck(ENTRY);
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify the written file matches exactly what we intended.
import { readFileSync } from "node:fs";
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("written entry.txt does not match the entry text");
}
console.log(`wrote ${outPath} (${[...ENTRY].length} chars)`);
