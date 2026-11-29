// Boost make.fun's newest posts on X (boost-x-daily-20261129-0000).
//
// The entry is the posts themselves: up to 4 posts of your own on X, each a
// quote of, or a direct reply to, a different one of make.fun's newest posts
// on x.com/makefunai, each carrying make.fun (or @makefunai) and your play
// code in its own words. This program does the only thing the grader needs
// from the repository: it copies POSTS.json from the repository root to the
// output directory, where the house reads the posts' addresses and then reads
// each post's reposts, quotes and likes from X itself. Nothing this program
// writes about the posts is scored: the score comes from X, 2 points per
// repost, 2 per quote, 1 per like, summed over the posts in POSTS.json.
//
// Node 22, standard library only, no network. Outside the grader's
// container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and
// /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json"));
} catch (err) {
  console.error(
    `POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`,
  );
  process.exit(1);
}
