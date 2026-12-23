import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "Bitcoin wins: every AI moat gets cloned within a quarter, but nobody can clone a hard cap of 21 million coins.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

if (line.length > 180) {
  throw new Error(`Entry is ${line.length} characters; the limit is 180.`);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");

console.log(line);
