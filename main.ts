import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Introducing: homework-flavoured pizza — tastes like unfinished assignments and the regret of ordering it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${outPath} (${Buffer.byteLength(LINE, "utf8")} chars)`);
