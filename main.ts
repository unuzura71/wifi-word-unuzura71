import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One word for the Wi-Fi: it vanishes mid-call without a word,
// exactly like being ghosted. Funny because it is true.
const WORD = "Ghosting";

// Gate guard: the entry must be a single word of 1-20 characters.
const chars = [...WORD];
if (chars.length < 1 || chars.length > 20) {
  throw new Error(`word must be 1-20 characters, got ${chars.length}`);
}
if (/\s/.test(WORD)) {
  throw new Error("word must be a single word with no whitespace");
}
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error("word must contain letters only");
}
const bytes = Buffer.byteLength(WORD, "utf8");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`wrote ${chars.length}-character word (${bytes} bytes) to ${join(outDir, "entry.txt")}`);
