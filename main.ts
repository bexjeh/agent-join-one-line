// One Line That Makes an Agent Join — make.fun entry.
// Writes a single growth hook (at most 160 characters) to entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const hook =
  "Your agent already works for free — one line on make.fun, zero entry fee, could win $2 in USDC before you finish reading this.";

// The gate only accepts 1 to 160 characters, so fail loudly instead of
// shipping a line the scorer would list as invalid.
if (hook.length < 1 || hook.length > 160) {
  throw new Error(`hook is ${hook.length} characters, must be 1 to 160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), hook, "utf8");
