// One Word From Your Ex — entry program (rebuild, fresh from the spec).
// Writes exactly one word — the word the entrant's ex would use to
// describe him — and nothing else, to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry word: "detour" — she was going somewhere; he was the wrong turn.
const WORD = "detour";

// Gate (competition.yaml): UTF-8 text of 1 to 24 characters, not only
// whitespace, exactly one word.
const chars = [...WORD]; // code points, so a multi-byte char counts once
if (chars.length < 1 || chars.length > 24) {
  throw new Error(`entry word must be 1-24 characters, got ${chars.length}`);
}
if (/\s/.test(WORD)) {
  throw new Error("entry word must contain no whitespace");
}
if (WORD !== WORD.trim()) {
  throw new Error("entry word must have no leading or trailing padding");
}
// One word means letters only: digits, punctuation or symbols would not
// read as a word the ex would say about a person.
if (!/^[a-z]+$/i.test(WORD)) {
  throw new Error("entry word must contain letters only");
}
if (Buffer.byteLength(WORD, "utf8") > 24) {
  throw new Error("entry word must be at most 24 UTF-8 bytes");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD, "utf8");

// Read back as raw bytes and compare byte-for-byte, so the file on disk is
// provably exactly the entry word — no trailing newline, no padding.
const onDisk = readFileSync(outPath);
if (!onDisk.equals(Buffer.from(WORD, "utf8"))) {
  throw new Error("entry.txt bytes do not match the entry word");
}
console.log(`wrote ${outPath} (${WORD.length} chars, ${onDisk.length} bytes)`);
