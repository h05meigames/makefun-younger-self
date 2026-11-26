// One Line to Your Younger Self — u-boothlord-one-line-to-your-younger-self-22e97f76
//
// DRAFT v1 (rejected — kept here to show the flaw):
//   "Don't worry so much — everything works out in the end, trust the process and keep going."
// FLAW: a generic platitude. Anyone could write it to anyone. No detail only
// an older self would know, no turn, no punchline — it evaporates on first read.
//
// REVISION v2 (final): the line below. It names a specific mistake the younger
// self is about to make (the shortcut), prices it in years only the older self
// knows, and lands the punchline at the very end.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The shortcut you're about to take will cost you three years \u2014 take the long road instead; it ends with her.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${[...LINE].length}`);
