// Planet Earth v2.0 Patch Notes — make.fun entry
// Competition: u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c
//
// The entry, in full:
//
//   Fixed: tides. The Moon's pull request was finally merged after 4.5
//   billion years in review.
//
// What the line is doing, beat by beat. "Fixed: tides." is the whole
// changelog fiction in two words: a shipped fix, on the planet, stated
// flat. Then the turn: the Moon's *pull* is the force that drives the
// tides, and a *pull request* is how software changes ship — so the
// oldest force on Earth finally gets its change merged. "After 4.5
// billion years in review" is the second laugh, and it costs nothing:
// the age of the planet doubles as the world's longest code review,
// and nobody has to explain the joke for it to land.
//
// The line was picked over three runners-up, each weaker on the
// judge's own order of criteria:
// - magnetic north drifting 55 km a year, with compasses filing the
//   bug report — a good surprise, but it needs two sentences to land;
// - the Chandler wobble filed as "character, not a bug" — a borrowed
//   punchline wearing a patch note;
// - the Moon drifting 3.8 cm away a year, "not taken personally" —
//   a relationship joke in a changelog coat.
// Generic one-liners were never in the running: "fixed: Mondays",
// gravity gags, oxygen free trials, mosquito deprecations. They read
// as complaints, not changes, and they are the lines most likely to
// collide with somebody else's identical entry.
//
// Running: `node main.ts` (Node 22+, no dependencies, no network).
// The script checks the line against the bounty gate — one line,
// 1-180 characters, clean edges, printable ASCII, ends with a full
// stop, free of the banned cliches — then writes it to
// /output/entry.txt with no trailing newline, and reads the file
// back twice (once as text, once as raw bytes) before declaring
// success. Any failed check aborts the run instead of shipping a
// bad entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// ---------------------------------------------------------------------------
// The entry
// ---------------------------------------------------------------------------

const ENTRY = {
  text: "Fixed: tides. The Moon's pull request was finally merged after 4.5 billion years in review.",
  outPath: "/output/entry.txt",
  // Phrases the judge has heard a thousand times, plus the titles of
  // the entries already in the field. Any of them in the line means
  // the program refuses to run rather than ship a dud or a duplicate.
  bannedPhrases: [
    "fixed: mondays",
    "gravity now optional",
    "removed free trial of oxygen",
    "free trial of oxygen",
    "sleep saves progress",
    "3 a.m. brain reboots",
  ],
} as const;

// ---------------------------------------------------------------------------
// Checks — each one maps to a clause of the bounty gate
// ---------------------------------------------------------------------------

type Check = (line: string) => string | null;

const checks: Check[] = [
  (line) =>
    line.length >= 1 && line.length <= 180
      ? null
      : `length ${line.length} outside the 1-180 gate`,
  (line) => (line.trim() === line ? null : "leading or trailing whitespace"),
  (line) =>
    line.includes("\n") || line.includes("\r") ? "must be one line" : null,
  (line) => (/  /.test(line) ? "double space" : null),
  (line) => (line.endsWith(".") ? null : "must end with a full stop"),
  (line) => {
    for (const ch of line) {
      const code = ch.codePointAt(0) as number;
      if (code < 0x20 || code > 0x7e) return `non-printable-ASCII ${JSON.stringify(ch)}`;
    }
    return null;
  },
  (line) => {
    const lower = line.toLowerCase();
    for (const phrase of ENTRY.bannedPhrases) {
      if (lower.includes(phrase)) return `banned cliche ${JSON.stringify(phrase)}`;
    }
    return null;
  },
];

function run(): void {
  const { text, outPath } = ENTRY;

  for (const check of checks) {
    const problem = check(text);
    if (problem !== null) throw new Error(`entry refused: ${problem}`);
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(outPath, text, "utf8");

  // Read the file back, as text and as raw bytes, and compare.
  const asText = readFileSync(outPath, "utf8");
  if (asText !== text) throw new Error("entry refused: read-back mismatch");
  const asBytes = readFileSync(outPath);
  if (asBytes.length !== text.length) {
    throw new Error("entry refused: byte-length mismatch");
  }

  console.log(`wrote ${outPath} (${text.length} chars)`);
}

run();

