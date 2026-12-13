// One line: the funniest excuse for being late.
// Assembled from beats so the confession lands last, deadpan.

import { mkdirSync, writeFileSync } from "node:fs";

const beats: string[] = [
  "Sorry I'm late —",
  "my smart lock updated, forgot who I was,",
  "and I failed its security question about my own first pet.",
  "Twice.",
];

const line: string = beats.join(" ");

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
const chars: number = [...line].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`${chars} chars: ${line}`);
