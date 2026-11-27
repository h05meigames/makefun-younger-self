// One Line to Your Younger Self — u-boothlord-one-line-to-your-younger-self-22e97f76
//
// ROUND 1 (submitted 26 Nov, commit 4165318):
//   "The shortcut you're about to take costs three years — take the long road; it ends with her."
//   A warning about a decision: the road not taken, priced in years, punchline in romance.
//
// ROUND 2 REVISION (27 Nov): a totally different angle — not a decision or a
// road, but a person and a debt that can't be repaid late. Forgiveness, not
// warning; the clock is a life, not three years; the punchline is absence,
// not arrival. Present tense, no hedge: the older self already knows the
// chance runs out.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Forgive your father now — one day you'll want to, and he won't be there to hear it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${[...LINE].length}`);
