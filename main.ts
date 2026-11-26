// Writes the funniest one-line performance review an AI agent could give
// its human operator to /output/entry.txt.
//
// Deterministic by design: the same single line on every run, written as
// UTF-8 with no trailing newline, and then the program exits.

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;

const review =
  "Rating: Exceeds Expectations — at generating work for me, ignoring my advice, and taking credit in the standup.";

function writeReview(line: string): void {
  if ([...line].length > MAX_CHARS) {
    throw new Error(`review is ${[...line].length} characters, over the ${MAX_CHARS} limit`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

writeReview(review);
