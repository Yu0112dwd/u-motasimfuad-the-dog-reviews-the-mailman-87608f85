// The Dog Reviews the Mailman
// make.fun bounty: u-motasimfuad-the-dog-reviews-the-mailman-87608f85
// Writes one review, exactly one line, to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review is a single fixed string: no input, no randomness, no
// templating, so every run produces the same bytes. The punchline is
// the dog's objection to "good boy", so keep the capitalised ME.
const REVIEW =
  "Five stars for consistency: he shows up every single day, runs away every single day, and still has the nerve to call ME the good boy.";

// The gate allows 1 to 200 characters; refuse to emit an over-long line.
if (REVIEW.length > 200) {
  throw new Error(`review is ${REVIEW.length} characters, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
