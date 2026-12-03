// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
// This entry's four posts are quotes by @Akira_merit (Tran Phuong Binh), made on
// 2026-12-03, each quoting a different one of make.fun's newest posts on X and
// each liked from the same account. The program itself only copies POSTS.json
// from the repository into /output/POSTS.json and exits 0: nothing it writes is
// scored, since the house reads POSTS.json from the repository and the posts
// themselves from X.
//
// Node 22, standard library only: no network, no wall clock, no files outside
// the repository, so the two runs write the same bytes. Outside the grader's
// container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and
// /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry lists one to four posts; refuse to copy a file that does not.
const listed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8')) as {
  posts?: unknown;
};
if (!Array.isArray(listed.posts) || listed.posts.length < 1 || listed.posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 posts.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
