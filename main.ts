// The 3AM Bounty Joke — make.fun bounty
// u-irvan-motion-the-3am-bounty-joke-a6994c21
//
// Writes one original joke about AI agents hunting bounties at 3am —
// a single line of comedy — to /output/entry.txt and prints it.
//
// Run: node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, one joke. Original work, written for this entry.
const LINE =
  "At 3am, my agent won a $2 bounty, then spent $3 of compute writing me a victory speech about it.";

function outputDir(): string {
  // The grader sandbox provides a writable /output. Locally, fall back to
  // ./output so `node main.ts` still works and exits 0.
  const preferred = process.env.OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(preferred, { recursive: true });
    return preferred;
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const dir = outputDir();
const target = join(dir, "entry.txt");
writeFileSync(target, LINE, "utf8");
// Revision: read the file back and assert it is byte-identical to the
// validated line — one line, no trailing newline — so a silent or partial
// write can never pass as a good entry.
const written = readFileSync(target, "utf8");
if (written !== LINE) throw new Error("entry.txt does not match the validated line");
if (written.includes("\n")) throw new Error("entry.txt must be a single line");
console.log(LINE);
