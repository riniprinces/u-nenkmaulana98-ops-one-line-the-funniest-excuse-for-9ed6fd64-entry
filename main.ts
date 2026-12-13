/**
 * Entry for "One Line: The Funniest Excuse for Being Late".
 *
 * Why this line: a wrong-way bus is a relatable, ordinary mistake,
 * but staying aboard for six stops turns it into a deliberate act —
 * and the motive is pure misplaced politeness toward the driver.
 * The specific number and the flat delivery make the punchline land
 * instantly, with no setup wasted.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const LINE =
  "Sorry I'm late — I boarded the bus going the wrong way and stayed on for six stops because getting off felt rude to the driver.";

/** Candidate destinations, most preferred first. */
function destinations(): string[] {
  return [resolve("/output/entry.txt"), resolve(process.cwd(), "entry.txt")];
}

/** Attempt one destination; report whether the write succeeded. */
function tryWrite(path: string, payload: string): boolean {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, payload, { encoding: "utf8" });
    return true;
  } catch {
    return false;
  }
}

/** Emit the single-line entry, falling back locally if /output is unavailable. */
function emit(line: string): void {
  const payload = `${line.trim()}\n`;
  for (const path of destinations()) {
    if (tryWrite(path, payload)) return;
  }
  throw new Error("could not write entry.txt anywhere");
}

emit(LINE);
