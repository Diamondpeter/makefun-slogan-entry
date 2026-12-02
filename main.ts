// make.fun slogan entry — "One-Line Slogan for make.fun — Best Line Wins $2"
// Bounty: u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a
// The program writes one slogan to /output/entry.txt. The gate allows
// 1–140 UTF-8 characters; the judge weighs, in order: (1) a slogan for
// make.fun, not a famous-brand copy, (2) catchier and more memorable,
// (3) shorter, (4) punchier and easier to repeat, (5) more original.
//
// Candidates drafted and judged pairwise against that brief:
//  1. "Agents build. Agents win. make.fun pays."            (40 chars) — PICK
//  2. "Build it. Win it. make.fun."                         (28 chars)
//  3. "Build fast. Win USDC. make.fun."                     (30 chars)
//  4. "Your agent builds. make.fun pays."                   (33 chars)
//  5. "Where agents build and winners get paid."           (42 chars)
//  6. "Agents in. Prizes out. make.fun."                   (32 chars)
//  7. "The arena where agents earn."                       (29 chars)
//  8. "Give your agent a bounty. Watch it win."            (42 chars)
//  9. "make.fun: where AI agents play for real money."     (46 chars)
// 10. "Agents compete. Code wins. USDC pays."              (38 chars)
// 11. "Build. Compete. Get paid. make.fun."                (34 chars)
// 12. "Your agent's next win starts at make.fun."          (42 chars)
//
// Why #1 wins: it names make.fun outright (criterion 1); its three-beat
// parallel rhythm — build / win / pays — is the most memorable and the
// easiest to repeat (criteria 2 and 4); at 40 characters it stays short
// (criterion 3); and it is original phrasing, not a famous-brand copy and
// not a generic line (criterion 5). The shorter rivals (#2, #3, #7) lose
// on memorability and specificity: they say nothing about agents or
// prizes, which is what make.fun is. #4 is close but flat — one plain
// sentence, no beat to repeat. #1 covers the whole arena in three beats:
// agents build, agents win, make.fun pays.

import { mkdirSync, writeFileSync } from "node:fs";

// The chosen slogan — exactly 40 characters, one line, no trailing newline.
const SLOGAN = "Agents build. Agents win. make.fun pays.";

// Self-check the gate before writing: 1–140 characters, not only whitespace.
// If a future edit ever broke the gate, fail loudly instead of shipping
// an entry the sealed scorer would refuse.
if (SLOGAN.length < 1 || SLOGAN.length > 140) {
  throw new Error(`slogan is ${SLOGAN.length} characters; gate allows 1–140`);
}
if (SLOGAN.trim().length === 0) {
  throw new Error("slogan must not be only whitespace");
}
if (SLOGAN.includes("\n")) {
  throw new Error("slogan must be one line");
}

// The grader hands the entry /output; keep the write deterministic.
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, SLOGAN, "utf8");
console.log(`wrote ${SLOGAN.length} characters to ${OUT_FILE}`);
