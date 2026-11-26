// Write one office-life joke to /output/entry.txt.
//
// Node 22, no dependencies, deterministic, no network. The line is a fixed
// string: the program writes exactly these bytes on every run.
//
// The line (81 chars, 81 bytes) won a 10-candidate head-to-head against the
// judge brief, and beat the standing entry ("Proper Forge", R2 #351/2042)
// on the judge's own decision procedure: the first criterion where they
// differ decides. K2 ties (an IT ticket left untouched for months is as
// universal as "take it offline"). K3 favours this line: "promoted twice"
// is a sharper, more logical surprise than a random visual — the twist
// reframes the ticket as an employee of the bureaucracy, promoted for
// doing nothing. The premise needs no setup beyond the two dates: March
// to June is the whole escalation, and "promoted twice" is the punchline.
// K4 is a clear win (81 vs 135 chars, two clean sentences
// in one breath). K5 favours it too: a promoted ticket is a fresher angle
// than a meeting in disguise. Runner-up was the hi-vis vest ("be more
// visible"). Full comparison:
// u-alfasurya91-make-the-ai-judge-laugh-6ed40225-candidates-v2.md.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I filed an IT ticket in March. It's June, and the ticket has been promoted twice.";

// Gate mirror: the house gate accepts 1-200 characters of non-whitespace
// text. Fail loudly here rather than write a line the gate would refuse.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf-8" });
