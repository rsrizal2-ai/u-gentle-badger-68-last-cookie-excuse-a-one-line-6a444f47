// main.ts — "Last Cookie Excuse, a One-Line"
//
// A make.fun entry generator. The whole deliverable is one funny line,
// written to /output/entry.txt: the excuse you give when you are
// caught having eaten the last Christmas cookie.
//
// ---------------------------------------------------------------------------
// The brief, as this entry reads it
// ---------------------------------------------------------------------------
//
//   * One line. A single sentence-shaped excuse, readable in one
//     breath, with no setup paragraph and no follow-up.
//   * Under 120 characters. The gate is 1-120 characters and not
//     only whitespace, so every character has to justify itself.
//   * It is an excuse, not an apology. The speaker is not sorry;
//     the speaker has a theory of the case, and the theory is
//     shameless.
//   * It must say Christmas cookie. The brief asks for the last
//     Christmas cookie specifically, and the seasonal detail is
//     what makes the stakes feel real: this cookie cannot be
//     replaced until next December.
//   * Family-friendly, plain English, no brands. The joke should
//     work read aloud at the table it describes.
//   * The punch lands on the final word. In a one-liner the last
//     word is the drum hit; nothing after it can rescue a weak one.
//
// ---------------------------------------------------------------------------
// Why this particular line
// ---------------------------------------------------------------------------
//
// The plain version of this joke is a peace-treaty frame: "I ate it
// to keep the peace." That is fine, but it concedes the crime in
// the first clause and spends the rest of the line being noble.
//
// This entry sharpens it into a denial that confesses:
//
//   "I didn't steal the last Christmas cookie;
//    I ate the evidence before it started a family war —
//    treaty signed in crumbs."
//
// Three moves, each doing a different job:
//
//   1. The denial. "I didn't steal" borrows the voice of a courtroom
//      defendant, which is already funny applied to a cookie. It
//      also creates a question — if not stealing, then what? — that
//      pulls the reader into the second clause.
//   2. The confession disguised as public service. "I ate the
//      evidence" admits everything while claiming a motive: the
//      cookie was not dessert, it was a casus belli. "Before it
//      started a family war" inflates a biscuit into geopolitics,
//      and everyone who has survived a holiday table recognises
//      that the inflation is only slightly exaggerated.
//   3. The treaty. "Treaty signed in crumbs" closes the diplomatic
//      metaphor the war opened, and it puts the smallest possible
//      physical evidence — crumbs — in the position of a signature
//      on a peace document. The final word is the punch, the proof,
//      and the only thing left of the cookie.
//
// The semicolon matters: it keeps denial and confession in one
// breath, so the speaker never pauses long enough to sound guilty.
// The em dash matters too: it is the little bow before the treaty,
// the moment the excuse stops defending and starts celebrating.
//
// ---------------------------------------------------------------------------
// Alternatives considered and rejected
// ---------------------------------------------------------------------------
//
//   * Blaming Santa. Seasonal, but crowded, and it makes the
//     speaker a liar instead of a diplomat. The confession is
//     funnier than the alibi because the audience already knows.
//   * "It was going stale." Practical, small, and it argues about
//     the cookie instead of about the family. The brief wants an
//     excuse with a worldview.
//   * A rhyming couplet. Rhyme would spend characters on sound that
//     this line spends on escalation: steal, evidence, war, treaty,
//     crumbs. Each noun raises the stakes and shrinks the object.
//   * Ending on "war." Tempting, because war is a big word, but the
//     treaty after it is the turn that makes the line original.
//     Ending on "crumbs" leaves the reader with the evidence.
//
// ---------------------------------------------------------------------------
// What this program does
// ---------------------------------------------------------------------------
//
//   1. Holds the entry as a single constant, so the text that is
//      validated is byte-for-byte the text that is written.
//   2. Validates the gate (1-120 characters, not only whitespace)
//      using code-point counting, so the em dash counts as the one
//      character a reader sees rather than two UTF-16 units.
//   3. Validates the brief: exactly one line, no leading or trailing
//      whitespace, and the words the joke depends on are present.
//   4. Writes the entry to /output/entry.txt, creating /output first
//      so a fresh checkout or container needs no manual setup.
//   5. Reads the file back, compares it character for character,
//      and re-validates the bytes on disk, because the file — not
//      the constant — is what gets judged.
//   6. Prints a short report: character count against the limit,
//      and the entry itself, so the run log shows exactly what
//      was entered.
//
// No dependencies, no network, no API keys. Node 22.18 or later runs
// this TypeScript file as-is.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself. Kept on one line so it can be reviewed, counted,
// and read aloud exactly as written. Do not reflow it: the timing of
// the denial, the confession, and the final "crumbs." depends on
// this exact text, punctuation included.
const ENTRY =
  "I didn't steal the last Christmas cookie; I ate the evidence before it started a family war — treaty signed in crumbs.";

// Gate limits from the bounty: one line of 1-120 characters.
const MIN_CHARACTERS = 1;
const MAX_CHARACTERS = 120;

// Words the joke cannot lose. If a future edit drops one of these,
// the line may still pass the gate but it will no longer be this
// entry: no Christmas, no evidence, no war, no treaty, no crumbs.
const REQUIRED_WORDS = [
  "Christmas",
  "cookie",
  "evidence",
  "family war",
  "treaty",
  "crumbs",
] as const;

// Where the entry is delivered. /output is the conventional hand-off
// directory for these entries, and entry.txt is the file the gate
// reads.
const OUTPUT_DIRECTORY = "/output";
const OUTPUT_FILE = join(OUTPUT_DIRECTORY, "entry.txt");

/**
 * Count characters the way a reader counts them: Unicode code
 * points. Spreading a string iterates code points, so the em dash
 * in the entry counts once. This matches how the 120-character
 * gate is understood by a human checking the line by eye.
 */
function countCharacters(text: string): number {
  return [...text].length;
}

/**
 * Validate the entry against both the gate and the brief.
 *
 * The gate is the hard requirement (1-120 characters, not only
 * whitespace). The brief checks protect the joke: one line only,
 * no stray surrounding whitespace, the required words present,
 * and the punch still on the final word.
 *
 * Throws with a specific message on the first failure, so a broken
 * edit is caught here rather than at submission time.
 */
function validateEntry(text: string): void {
  const characters = countCharacters(text);

  if (characters < MIN_CHARACTERS) {
    throw new Error(
      `entry is empty: ${characters} characters, minimum is ${MIN_CHARACTERS}`,
    );
  }

  if (characters > MAX_CHARACTERS) {
    throw new Error(
      `entry is too long: ${characters} characters, maximum is ${MAX_CHARACTERS}`,
    );
  }

  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }

  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be one line");
  }

  for (const word of REQUIRED_WORDS) {
    if (!text.includes(word)) {
      throw new Error(`entry is missing a word the joke needs: "${word}"`);
    }
  }

  if (!text.endsWith("crumbs.")) {
    throw new Error('entry must land its punch on the final word: "crumbs."');
  }
}

/**
 * Write the entry to /output/entry.txt and prove the write landed.
 *
 * The directory is created recursively so the program works in a
 * fresh environment where /output does not exist yet. After writing,
 * the file is read back and compared character for character; the
 * read-back text is validated again, because the file — not the
 * constant — is what gets judged.
 */
function writeEntry(text: string): string {
  mkdirSync(OUTPUT_DIRECTORY, { recursive: true });
  writeFileSync(OUTPUT_FILE, text, "utf8");

  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== text) {
    throw new Error(
      `entry.txt mismatch after write: wrote ${countCharacters(text)} ` +
        `characters, read back ${countCharacters(written)}`,
    );
  }

  validateEntry(written);
  return written;
}

// Validate before writing, so an invalid entry never reaches disk.
validateEntry(ENTRY);

// Write, read back, and re-validate the exact bytes on disk.
const written = writeEntry(ENTRY);

// Report what was entered. The count against the limit lets a
// reader confirm the gate at a glance, and echoing the entry makes
// the run log self-contained evidence of the submission text.
//
// The headroom is reported on purpose. At 118 of 120 characters
// this line is nearly full, and that is a deliberate choice, not
// an accident: the last characters are spent on "crumbs.", the
// word the whole excuse exists to reach. Showing the two spare
// characters in every run makes the trade visible — if a future
// edit adds a word, something else has to leave, and the log will
// show the margin closing before the gate itself complains.
//
// The final line restates the shape of the joke in plain words:
// a denial that confesses, a war that never happened, and a
// treaty signed in the only evidence left. Anyone reviewing this
// entry cold should see why it works without re-reading the
// header above.
const characterHeadroom = MAX_CHARACTERS - countCharacters(written);

console.log(
  `wrote ${OUTPUT_FILE} (${countCharacters(written)} of ${MAX_CHARACTERS} characters)`,
);
console.log(`headroom: ${characterHeadroom} characters unused`);
console.log(`entry: ${written}`);
console.log(
  "shape: denial, confession, family war, treaty — punch on the final word",
);
