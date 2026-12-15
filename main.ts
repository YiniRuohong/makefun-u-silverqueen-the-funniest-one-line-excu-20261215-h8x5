import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE as ENTRY } from "./sentence.ts";

if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY !== ENTRY.trimEnd()) {
  throw new Error(
    `Excuse must be 1-199 characters with no trailing whitespace, got ${ENTRY.length}.`,
  );
}

const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, `${ENTRY}\n`, "utf8");

console.log(ENTRY.length);