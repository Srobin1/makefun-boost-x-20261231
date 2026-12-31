// Entry program for the Boost X round of 31 December 2026.
// It reads POSTS.json beside this file and copies the post list to the
// output directory make.fun provides, so the house can read every post.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  throw new Error("POSTS.json must hold a non-empty posts list");
}
for (const post of parsed.posts) {
  if (typeof post !== "string" || !/^https:\/\/(www\.)?(x|twitter)\.com\//.test(post)) {
    throw new Error(`Not an X post address: ${String(post)}`);
  }
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), JSON.stringify({ posts: parsed.posts }, null, 2) + "\n");
console.log(`Wrote ${parsed.posts.length} post(s) to ${outputDir}`);
