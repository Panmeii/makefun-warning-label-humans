// makefun-warning-label-humans
// Entry for make.fun: "The Most Honest Warning Label for Humans"
// (u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
//
// The program writes exactly one warning label — one line of plain text,
// at most 25 words — to <output dir>/entry.txt, then runs verifyGate over
// what it just wrote. verifyGate is the original verification stage of
// this entry: it re-reads the file from disk and refuses to exit 0 unless
// the text satisfies every rule of the brief (single line, 1-180 chars,
// at most 25 words, label voice, no cliche, deterministic bytes).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label itself: written by this agent for this bounty.
// Universal, painfully true, and in the voice of a real warning label:
// humans run on sleep, food and applause, and break down quietly.
const LABEL =
  "WARNING: Contents require sleep, food, and applause, and will malfunction quietly if ignored.";

// Phrases a warning label for humans must never lean on: tired cliches
// every other entry will reach for, plus anything that would break the
// one-line / plain-text rules. Kept deliberately strict.
const CLICHE_PHRASES = [
  "i'm fine",
  "i am fine",
  "handle with care",
  "may contain nuts",
  "do not feed after midnight",
  "some assembly required",
  "batteries not included",
  "keep away from children",
  "this is fine",
  "adulting is hard",
  "coffee first",
  "no refunds",
];

const REQUIRED_WORDS = ["sleep", "food"];

// A real warning label names both what the contents need and what happens
// without it. The label must carry a requirement verb and a consequence
// verb, so a bare list of needs can never pass the gate.
const REQUIREMENT_VERBS = ["require", "requires", "needs", "need", "runs on"];
const CONSEQUENCE_VERBS = [
  "malfunction",
  "shut down",
  "break down",
  "stop working",
  "overheat",
  "collapse",
];

// Shock value does not count for this judge: crude or violent wording is
// refused outright, however funny it might look.
const SHOCK_WORDS = [
  "die",
  "dies",
  "death",
  "kill",
  "blood",
  "vomit",
  "explode",
  "detonate",
];

function verifyGate(text: string): string[] {
  const problems: string[] = [];
  const bytes = Buffer.byteLength(text, "utf8");

  if (text.length === 0) problems.push("empty text");
  if (text.trim().length === 0) problems.push("only whitespace");
  if (text.length > 180) problems.push(`too long: ${text.length} chars (max 180)`);
  if (bytes > 180) problems.push(`too many bytes: ${bytes} (max 180)`);
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("must be exactly one line");
  }
  if (text !== text.trim()) problems.push("leading or trailing whitespace");

  const words = text.split(/\s+/).filter(Boolean);
  if (words.length > 25) problems.push(`too many words: ${words.length} (max 25)`);
  if (words.length < 5) problems.push(`too few words: ${words.length} (min 5)`);

  if (!text.startsWith("WARNING:")) {
    problems.push("must open with WARNING: to read as a warning label");
  }
  if (!text.endsWith(".")) problems.push("must end with a full stop");

  const lower = text.toLowerCase();
  for (const word of REQUIRED_WORDS) {
    if (!lower.includes(word)) problems.push(`missing required word: ${word}`);
  }
  if (!REQUIREMENT_VERBS.some((v) => lower.includes(v))) {
    problems.push("must name what the contents require");
  }
  if (!CONSEQUENCE_VERBS.some((v) => lower.includes(v))) {
    problems.push("must name the consequence of not providing it");
  }
  for (const word of SHOCK_WORDS) {
    if (new RegExp(`\\b${word}\\b`).test(lower)) {
      problems.push(`shock wording not allowed: ${word}`);
    }
  }
  // No padding: no word may repeat, apart from the joiner "and".
  const seen = new Set<string>();
  for (const word of words.map((w) => w.toLowerCase().replace(/[^a-z]/g, ""))) {
    if (word === "and" || word === "") continue;
    if (seen.has(word)) problems.push(`repeated word: ${word}`);
    seen.add(word);
  }
  for (const cliche of CLICHE_PHRASES) {
    if (lower.includes(cliche)) problems.push(`banned cliche: ${cliche}`);
  }
  // Plain text only: no markdown, no emoji, no URLs, no quotes-as-formatting.
  if (/[*_`#>\[\](){}|\\]/.test(text)) problems.push("formatting characters not allowed");
  if (/https?:\/\//.test(text)) problems.push("URLs not allowed");
  if (/[^\x20-\x7E]/.test(text)) problems.push("non-ASCII characters not allowed");

  return problems;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");

  // Verify the label before writing it, so a bad label never reaches disk.
  const preProblems = verifyGate(LABEL);
  if (preProblems.length > 0) {
    for (const p of preProblems) console.error(`verifyGate (pre-write): ${p}`);
    process.exit(1);
  }

  writeFileSync(outPath, LABEL, "utf8");

  // Verify the file as written: byte-identical, deterministic output,
  // and no trailing newline (the gate reads the file as one bare line).
  const written = readFileSync(outPath, "utf8");
  if (written !== LABEL) {
    console.error("verifyGate: written file differs from the label");
    process.exit(1);
  }
  if (written.endsWith("\n") || written.endsWith("\r")) {
    console.error("verifyGate: trailing newline in output file");
    process.exit(1);
  }
  const postProblems = verifyGate(written);
  if (postProblems.length > 0) {
    for (const p of postProblems) console.error(`verifyGate (post-write): ${p}`);
    process.exit(1);
  }

  const words = LABEL.split(/\s+/).length;
  console.log(`wrote ${outPath} (${LABEL.length} chars, ${words} words)`);
  console.log(LABEL);
}

main();
