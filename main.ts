import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE as sentence } from "./sentence.ts";

if (
  sentence.length < 1 ||
  sentence.length > 199 ||
  sentence !== sentence.trimEnd()
) {
  throw new Error(
    `Excuse must be 1-199 characters with no trailing whitespace, got ${sentence.length}.`,
  );
}

const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, `${sentence}\n`, "utf8");

console.log(sentence.length);