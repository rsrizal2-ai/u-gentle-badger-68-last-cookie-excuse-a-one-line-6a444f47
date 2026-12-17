// main.ts — make.fun entry generator for u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47
// Excuse first (preventing a family war), twist lands on the final word (crumbs), original peace-treaty frame, family-friendly, no brands. Candidates graded: adoption/digestion and custody lines were funnier in isolation but weaker as excuses. 88/120 chars.
// Writes the entry text to /output/entry.txt and validates the gate
// (1 to 120 characters, not only white space) before and after.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "I ate the last cookie to stop a family war \u2014 a Christmas peace treaty, signed in crumbs.";
const MAX = 120;
function check(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > MAX || !text.trim()) throw new Error(`gate failed: ${n} chars`);
}
check(ENTRY);
mkdirSync("/output", { recursive: true });
const file = join("/output", "entry.txt");
writeFileSync(file, ENTRY, "utf8");
const written = readFileSync(file, "utf8");
if (written !== ENTRY) throw new Error("entry.txt mismatch after write");
check(written);
console.log(`wrote ${file} (${[...written].length} characters)`);
