// One Line to Your Younger Self — u-boothlord-one-line-to-your-younger-self-22e97f76
//
// DRAFT v1 (rejected — kept here to show the flaw):
//   "Don't worry so much — everything works out in the end, trust the process and keep going."
// FLAW: a generic platitude. Anyone could write it to anyone. No detail only
// an older self would know, no turn, no punchline — it evaporates on first read.
//
// REVISION v2 (superseded): the line named the mistake and priced it in
// years, but hedged with "will cost" and padded with "instead" —
// an older self who already lived it wouldn't hedge.
//
// REVISION v3 (final): present tense, no filler. "costs" (not "will cost")
// because the older self has already paid it; "instead" dropped because
// "take the long road" already is the alternative. One breath, one turn,
// punchline at the very end.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The shortcut you're about to take costs three years \u2014 take the long road; it ends with her.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${[...LINE].length}`);
