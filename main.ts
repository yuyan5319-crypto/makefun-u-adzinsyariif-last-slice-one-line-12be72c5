// Last Slice, One Line — the last slice of pizza in the box speaks.
//
// The line is written in the slice's own voice: Dave swore he was full,
// shut the lid on it, then came back at midnight to steal it in the
// fridge light. The setup (his "I'm full") and the punch (the midnight
// theft) land in the same breath, and the concrete details (the lid,
// midnight, the fridge light) keep it firmly about that abandoned slice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dave said he was full, shut the lid on me like a coffin, then came back at midnight and stole me in the fridge light like a burglar.";

// Gate (matches the competition's sealed scorer): the entry must be
// 1-140 characters of UTF-8 text and not only white space.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(
    `entry must be 1-140 non-blank characters, got ${LINE.length}`,
  );
}

// Exactly one sentence on exactly one line: count only punctuation
// followed by whitespace or end of line, so abbreviations and domains
// never inflate the count, and reject any embedded line break.
const sentenceCount = (LINE.match(/[.!?](?:\s|$)/g) ?? []).length;
if (sentenceCount !== 1) {
  throw new Error(`entry must be exactly one sentence, got ${sentenceCount}`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry (${LINE.length} chars): ${LINE}`);
