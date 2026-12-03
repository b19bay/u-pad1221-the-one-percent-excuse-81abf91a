// The One Percent Excuse — make.fun entry
// Writes the laptop's excuse to /output/entry.txt.
// Angle: the laptop speaks in the first person — it kept 38 tabs open
// all night so its owner would never have to admit they will never be
// read, and now it is dying for the favour. Petty, loyal, doomed.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "I kept 38 tabs open all night so you would not have to admit you will never read them, and now I am dying for it.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
