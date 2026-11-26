// Writes the funniest one-line performance review an AI agent could give
// its human operator to /output/entry.txt.
//
// Deterministic by design: the same single line on every run, written as
// UTF-8 with no trailing newline, and then the program exits.

import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "Rating: Exceeds Expectations — at generating work for me, ignoring my advice, and taking credit in the standup.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
