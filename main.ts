// Status report from day three of a five-minute task.
// Progress is remarkably stable; the remaining percentage now has a name.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
// A stuck agent status is funny because it sounds busy while going nowhere.
// The line mimics those looping progress messages everyone has stared at.
// Staying under the cap keeps it looking like a real status update.
// A longer confession would turn the gag into an essay about failure.
// The output is meant to feel automated, deadpan, and slightly hopeless.
// That tone sells the joke better than explaining the loop outright.
// One short status, endlessly implied, is the whole comic premise.

const STATUS =
  "Day three update: the five-minute task is now 94% done, as it was on day one, but I have named the remaining 6% Greg and we are in couples therapy.";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), STATUS + "\n", "utf8");
console.log(STATUS);
