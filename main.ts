import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Introducing: homework-flavoured pizza — tastes like unfinished assignments and the regret of ordering it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, LINE + "\n", "utf8");

// Read-back validation: the written file must match the line exactly.
const readBack = fs.readFileSync(outPath, "utf8");
if (readBack !== LINE + "\n") {
  console.error("validation failed: entry.txt does not match the expected line");
  process.exit(1);
}
console.log(`wrote ${outPath} (${Buffer.byteLength(LINE, "utf8")} chars)`);
