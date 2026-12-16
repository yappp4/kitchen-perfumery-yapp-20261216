// SPDX-License-Identifier: MIT
// Kitchen Perfumery entry: writes one short DIY perfume recipe to entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const lines = [
  "Blue Kitchen 30.0g inspired-by spray (not the original):",
  "Top: lemon oil 1.8g, grapefruit oil 1.2g, mint oil 0.6g.",
  "Heart: ginger oil 0.9g, grapefruit oil 0.6g.",
  "Base: cedarwood oil 2.4g, sandalwood oil 1.8g, incense oil 0.9g.",
  "Oils total 10.2g; add 19.8g perfumer's alcohol (95%) = 30.0g.",
  "Mechanism: citrus-mint lifts first, ginger bridges, then dry",
  "cedar-sandalwood with incense holds a clean woody tail.",
  "Steps: 1) Weigh base oils into a clean 50ml amber bottle, swirl 30s.",
  "2) Add heart oils, then top oils; swirl 30s. 3) Pour alcohol in",
  "slowly, cap, shake 20 times. 4) Macerate 14 days in a dark cupboard",
  "at 18-22C, shake 5s daily; rest 48 hours before first use.",
  "Safety: patch-test 0.1ml on the inner forearm, wait 24 hours; stop",
  "if red or itchy, keep off broken skin, avoid sun on it for 12 hours.",
];

const text = lines.join("\n") + "\n";
if (text.length < 1 || text.length > 800) {
  throw new Error(`entry.txt length ${text.length} outside 1-800`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";
mkdirSync(outDir, { recursive: true });
const outFile = resolve(outDir, "entry.txt");
writeFileSync(outFile, text, "utf8");
chmodSync(outFile, 0o644);
console.log(`wrote ${text.length} chars to entry.txt`);
