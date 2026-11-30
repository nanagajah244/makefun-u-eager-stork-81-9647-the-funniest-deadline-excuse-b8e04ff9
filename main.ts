// The Funniest Deadline Excuse — make.fun bounty
// u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.
//
// The entry is one line: the funniest excuse a human gives for missing a
// deadline, fixed in code. It is written to /output/entry.txt byte-for-byte,
// with no trailing newline, so the output is exactly the line itself on
// every run: no randomness, no date, no network, no files outside this
// repository.
//
// Runs on Node 22+ (the grader runs Node 22), standard library only.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The excuse: a morning lost negotiating with a pigeon that had moved
// into the car. "Sorry I missed it" anchors it as a real deadline excuse;
// the pigeon is the concrete surprise — a small, specific, true-sounding
// disaster, in words a real person would actually say out loud.
//
// Gate check: 94 characters, 1 line, not whitespace-only — inside the
// sealed scorer's 1–120 character window.
const EXCUSE =
  "Sorry I missed it — I spent the morning convincing a pigeon it did not live in my car anymore.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, EXCUSE, "utf8");
