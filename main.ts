// SOL Tomorrow: The Sharpest One-Line Call — make.fun entry.
// Writes one sentence: an exact SOL/USD price call for tomorrow plus the
// single catalyst behind it, to entry.txt in the output directory
// ($MAKEFUN_OUTPUT_DIR, falling back to /output). No dependencies;
// runs on Node 22+ exactly as written.

import { chmodSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL closes tomorrow, Dec 11, at $64.80: reclaiming today's $63.27 high trips the stop cluster above $64, and covering shorts chase thin offers to $64.80.";

// Gate from the competition rules: UTF-8 text of 1 to 160 characters, not
// only white space. The brief adds: one sentence, exact price, day, catalyst.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`gate: entry is ${chars} characters, must be 1-160`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("gate: entry must be one line");
  }
  // Brief-specific: exact price, named day, one sentence only.
  if (!/\$\d+\.\d{2}/.test(line) || !line.includes("tomorrow, Dec 11")) {
    throw new Error("brief: call needs an exact price and the day");
  }
  if (line.includes(". ") || !line.endsWith(".")) {
    throw new Error("brief: call must be exactly one sentence");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const dst = join(outDir, "entry.txt");
  const tmp = join(outDir, ".entry.txt.tmp");
  writeFileSync(tmp, ENTRY, "utf8");
  // The grader reads outputs as a different user: world-readable, set
  // before the atomic rename so the visible file is never mode 0600.
  chmodSync(tmp, 0o644);
  renameSync(tmp, dst);
  const back = readFileSync(dst, "utf8");
  if (back !== ENTRY) {
    throw new Error("verify: entry.txt read-back does not match the entry line");
  }
  console.log(ENTRY);
  console.log(`wrote ${dst} (${[...ENTRY].length} characters, mode 0644, read-back verified)`);
}

main();
