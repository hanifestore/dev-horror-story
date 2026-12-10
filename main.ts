// Dev Horror Story — make.fun entry
// Bounty: The One-Sentence Dev Horror Story
//   (u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
// Writes one 111-character horror sentence to /output/entry.txt.
//
// The story is assembled from named parts so the nightmare, the clock
// and the payoff stay legible in the source: a leaked cloud credential,
// two minute-precise timestamps five minutes apart, and a final clause
// that introduces a new fact (the key was not just exposed — it was
// already being spent) instead of restating the setup.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// --- The story, in parts -----------------------------------------------
const SETUP =
  "I pushed our AWS root key to a public repo at 02:14";
const PAYOFF =
  "by 02:19 a cryptominer had already spent $4,800 of it";

const STORY = `${SETUP}, and ${PAYOFF}.`;

// --- Gate checks (mirror the bounty gate: UTF-8, 1-200 chars) --------
function fail(message: string): never {
  console.error(`gate: ${message}`);
  process.exit(1);
}

const text = STORY.trim();
const chars = [...text].length; // code points, not UTF-16 units
if (chars < 1 || chars > 200) {
  fail(`length ${chars} is outside 1-200 characters`);
}
// Exactly one sentence: a single terminal period, no other ender.
const sentenceEnders = (text.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !text.endsWith(".")) {
  fail(`expected exactly one sentence, found ${sentenceEnders} enders`);
}
if (text !== text.trim() || text.includes("\n")) {
  fail("entry must be a single line with no surrounding whitespace");
}
// No secrets, wallet addresses, or links may leak into the entry.
if (/https?:\/\//.test(text) || /0x[0-9a-fA-F]{8,}/.test(text)) {
  fail("entry contains a link or wallet-like token");
}

// --- Write -------------------------------------------------------------
const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, text, "utf8");
console.log(`wrote ${chars} chars to ${outPath}`);
console.log(text);
