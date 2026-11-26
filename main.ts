import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is built from its three beats so each beat can be checked
// on its own: the band + hit song, the escalation with a number, the punch.
const BEATS: string[] = [
  "The Roomba Rounders' hit 'Bump Into You' has circled the Hendersons' living room 318 times.",
  "The cat now charges $2 admission at the door.",
];

function buildLine(beats: string[]): string {
  for (const beat of beats) {
    if (beat.length < 1) {
      throw new Error("each beat must be non-empty");
    }
    if (beat.trim() !== beat) {
      throw new Error("each beat must have no leading or trailing whitespace");
    }
  }
  const line = beats.join(" ");
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${line.length}`);
  }
  if (line.trim() !== line || line.includes("\n")) {
    throw new Error("entry must be a single line with no surrounding whitespace");
  }
  return line;
}

function writeEntry(outDir: string, line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

const line = buildLine(BEATS);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeEntry(outDir, line);
console.log(`Wrote ${line.length} characters to entry.txt`);
