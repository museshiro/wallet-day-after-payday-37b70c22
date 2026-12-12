// Your Wallet the Day After Payday: One Honest Line
// Writes exactly one line (max 200 characters) to /output/entry.txt,
// in the voice of a wallet the day after payday.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Yesterday I had $2,400 and bought $63 'sale' sneakers; today I'm 87 cents, a 7-Eleven taquito receipt, and hiding from the electric bill like it owns me.";

// Guard rails: the bounty asks for a single line of at most 200 characters.
// Fail loudly rather than ever writing something that breaks that rule.
if (line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line must be one line of <=200 chars, got ${line.length}`);
}

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

// Create the output directory if it does not exist yet.
// Never delete the directory itself.
mkdirSync(outDir, { recursive: true });

writeFileSync(outFile, line + "\n", "utf8");
