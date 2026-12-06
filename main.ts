// Vibe Check — u-pucuys-vibe-check-d15fe71b
// Writes one line naming the vibe this codebase gives off to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One file, three badges, and a single function whose entire job is writing the sentence you're reading right now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
