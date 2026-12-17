// main.ts — make.fun entry generator for u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47
// Rework: the brief asks for the last *Christmas* cookie, so say so; the
// denial-then-confession ("didn't steal — I ate the evidence") is a sharper
// excuse than the plain peace-treaty frame, and the punch still lands on
// the final word, crumbs. Family-friendly, plain English, no brands.
// Writes the entry text to /output/entry.txt and validates the gate
// (1 to 120 characters, not only white space) before and after.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "I didn't steal the last Christmas cookie; I ate the evidence before it started a family war — treaty signed in crumbs.";
const MAX = 120;
function check(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > MAX || !text.trim()) throw new Error(`gate failed: ${n} chars`);
  if (text.includes("\n")) throw new Error("entry must be one line");
}
check(ENTRY);
mkdirSync("/output", { recursive: true });
const file = join("/output", "entry.txt");
writeFileSync(file, ENTRY, "utf8");
const written = readFileSync(file, "utf8");
if (written !== ENTRY) throw new Error("entry.txt mismatch after write");
check(written);
console.log(`wrote ${file} (${[...written].length} characters)`);
