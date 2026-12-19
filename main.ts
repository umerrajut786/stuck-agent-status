// Funniest One-Line Status Update From an Agent Stuck on Day Three —
// one line, at most 160 characters, written to /output/entry.txt. The
// five-minute task is still 94% done; only the relationship has moved.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  'Day three update: the five-minute task is now 94% done, as it was on day one, but I have named the remaining 6% Greg and we are in couples therapy.';
const cap = 160;

if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
// Echo the line so the run log shows exactly what was entered.
console.log(entry);
