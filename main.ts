import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE as sentence } from "./sentence.ts";
import { validateSentence } from "./validate.ts";

const text = validateSentence(sentence);

function resolveOutputPath(): string {
  return process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
}

const output = resolveOutputPath();

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, `${text}\n`, "utf8");

console.log(text.length);