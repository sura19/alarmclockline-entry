// One Line You Say to Your Alarm Clock — entry program.
// Writes the single spoken line to entry.txt in the output directory.
// Node standard library only; no network access.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a half-asleep lie told to the clock, with a threat attached.
// Opens by refusing to get up outright, so the bargain reads instantly;
// the invented voicemail and the speakerphone threat carry the joke.
const LINE =
  "Let me sleep. Diane from scheduling cancelled today and left you a voicemail — check it silently, or I'm putting you on speaker with Diane.";

// Competition gate: exactly one line, 1-160 characters, no embedded newline.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line without newline characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
