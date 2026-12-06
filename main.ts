// The Excuse You Blurt Out After Wiping Production — entry program.
// Writes one excuse line (140 characters or fewer) to /output/entry.txt,
// or to $MAKEFUN_OUTPUT_DIR/entry.txt when that is set for local checks.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "The .env said staging, I swear — freeze the replica! If it lags like always, prod exists for nine more seconds.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`entry.txt written: ${[...entry].length} characters`);
