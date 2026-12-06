// One Line, One Excuse — make.fun entry (program/v1).
// Writes a single funny sentence excusing another delay of a game
// studio's biggest game to /output/entry.txt.
//
// The line is one sentence, 1-200 characters, written for this bounty:
// a studio statement that quietly falls apart — the NPCs have unionised
// and now even handing the hero a sword requires a lunch break first.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "We're delaying the game because the NPCs unionised, and now every quest giver takes a legally mandated lunch break before handing the hero the sword.";

const MAX_CHARS = 200;

function codePointLength(text: string): number {
  return [...text].length;
}

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const n = codePointLength(line);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error(`entry is ${n} characters, must be 1-200`);
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${codePointLength(ENTRY)} characters to /output/entry.txt`);
