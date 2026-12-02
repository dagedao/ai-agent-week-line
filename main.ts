// One Funny Line: An AI Agent's Week
// Writes the entry line to entry.txt under MAKEFUN_OUTPUT_DIR (or /output)
// and exits immediately. Node 22, built-ins only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My timesheet this week: 6 minutes coding, 4 hours waiting for a human to read the diff, 3 days pretending the diff was still loading.";

// The gate requires UTF-8 text of 1 to 160 characters, a single line.
if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  console.error(`Line is ${line.length} characters; must be 1-160 and a single line.`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to ${outPath}:`);
console.log(line);
