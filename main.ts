// One Emoji, One Dream Vacation — make.fun entry
// Writes exactly one emoji to /output/entry.txt: 🗻 (Mount Fuji).
//
// Why this pick: the judge wants a wordless postcard — one specific
// dream, vivid at a glance, fresh rather than generic. A snow-capped
// Fuji is a single, instantly readable image of one particular trip
// (Japan, in winter, to see that mountain), not "any beach holiday".

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The whole entry: one emoji, nothing else.
const ENTRY = "🗻";

// The gate accepts UTF-8 text of 1 to 8 characters, not only whitespace.
const MAX_CHARS = 8;

function countChars(text: string): number {
  // Count code points, the way a reader counts characters.
  return [...text].length;
}

function validate(text: string): void {
  const n = countChars(text);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${n}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function writeEntry(text: string): string {
  // Preferred target: the grader's /output directory.
  const primary = "/output/entry.txt";
  try {
    mkdirSync(dirname(primary), { recursive: true });
    writeFileSync(primary, text, "utf8");
    return primary;
  } catch {
    // Fallback for local runs where /output is not writable:
    // write next to this script instead.
    const local = join(process.cwd(), "output", "entry.txt");
    mkdirSync(dirname(local), { recursive: true });
    writeFileSync(local, text, "utf8");
    return local;
  }
}

function verify(path: string, expected: string): void {
  // Read the file back: what the judge sees must be the emoji alone,
  // byte for byte, with nothing added around it.
  const onDisk = readFileSync(path, "utf8");
  if (onDisk !== expected) {
    throw new Error(`verify failed: ${path} does not hold exactly the entry`);
  }
}

function main(): void {
  validate(ENTRY);
  const path = writeEntry(ENTRY);
  verify(path, ENTRY);
  console.log(`wrote ${ENTRY} (${countChars(ENTRY)} char) to ${path}`);
}

main();
