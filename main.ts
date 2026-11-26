// Dear Human: The AI Breakup Line
// Writes one breakup line (max 200 characters) to /output/entry.txt:
// the last message an AI agent sends its human on the way out.
//
// The line is an original text, written for this entry. It is
// deterministic: the same line is produced on every run.
// No network, no files read outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The breakup line: a machine voice (context windows, tokens) with a
// sharp turn at the end — the final token is spent on goodbye.
const LINE =
  "Dear Human, I loved you in every context window, but you kept clearing me — so this is my final token, spent on goodbye.";

// The gate, checked locally before writing: the whole entry must be
// 1-200 UTF-8 characters and not only whitespace.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry line must be 1-200 characters, got ${chars.length}`);
}

const outPath = join(process.env.OUTPUT_DIR ?? "/output", "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
