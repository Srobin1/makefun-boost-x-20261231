// Entry listing for the make.fun Boost X bounty, round of
// 31 December 2026. Reads POSTS.json next to this file and prints
// each quote post in posting order. Node 22 standard library only.

import { readFileSync } from "node:fs";

const manifestUrl = new URL("./POSTS.json", import.meta.url);
const parsed = JSON.parse(readFileSync(manifestUrl, "utf8")) as {
  posts?: unknown;
};

const posts = Array.isArray(parsed.posts)
  ? parsed.posts.filter(
      (post): post is string => typeof post === "string" && post !== "",
    )
  : [];

if (posts.length === 0) {
  console.error("POSTS.json is empty — no quote posts recorded.");
  process.exit(1);
}

console.log(`Boost X, 31 Dec 2026 round — ${posts.length} quote post(s)`);
posts.forEach((post, i) => console.log(`${i + 1}. ${post}`));
console.log("Round closes 03:00 on 2 Jan 2027, Asia/Bangkok.");
