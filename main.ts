// The Funniest Lazy One-Liner
// Writes a single lazy one-liner (<= 200 chars) to /output/entry.txt.
// The line is fixed: the grader reads the exact text the program writes,
// so the output is deterministic — no randomness, no input, no network.

import { mkdirSync, writeFileSync } from "node:fs";

// The joke: a to-do list whose only item is making the to-do list,
// and the author has been putting that one item off since 2019.
// Self-referential procrastination — too lazy to even organise
// being lazy. The setup is one beat, the twist is the whole list,
// and the date makes it lived-in instead of a generic quip.
const LINE =
  "My to-do list has one item on it: 'make a to-do list.' I've been putting it off since 2019.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// a single line, not only white space.
function validate(line: string): void {
  if (line.length === 0 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(LINE);
  // Never remove /output — the grader mounts it and runs as an
  // unprivileged user, so only create it if it is missing.
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  console.log(`wrote ${LINE.length} chars: ${LINE}`);
}

main();
