import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final: sharper punchline — the wallet denies its own 3am chart-checking,
// which is painfully true of any degen's week.
const line =
  "Mercury retrogrades into your seed phrase: your wallet moons Tuesday, panics Wednesday, and pretends it never checked the chart.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
