// The Houseplant's Complaint, One Line.
// Writes the plant's single text message to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt). Deterministic: one fixed line, no network,
// no clock, no randomness. The line is 17 words and 92 characters: one dry,
// deadpan resignation text from a thirsty plant, ending on its strongest word.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "This is my two weeks' notice. The cactus next door offered me a damp windowsill and respect.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
