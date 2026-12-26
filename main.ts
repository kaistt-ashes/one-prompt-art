// Entry for the make.fun bounty "Make a short post about 1 Prompt Art"
// (slug: u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104).
//
// The entry is the post itself: a short original video about 1 Prompt Art
// (one shared painting that everyone paints together, one prompt per person
// per day, painted in by AI, every stage kept as a moment), posted natively
// on X as a video. POST.json names that post and the house reads its view
// count from X; the score is the post's views. Nothing this program writes
// about the post is scored — it only copies POST.json to the output dir.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
