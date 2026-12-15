import { validateSentence } from "./validate.ts";

function expectRejected(label: string, text: string): void {
  try {
    validateSentence(text);
  } catch {
    return;
  }

  throw new Error(`selftest failed: "${label}" was not rejected`);
}

expectRejected("empty", "");
expectRejected("too long", "x".repeat(200));

const accepted = "Sorry I'm late - the traffic light held a vote.";
if (validateSentence(accepted) !== accepted) {
  throw new Error('selftest failed: "valid" sentence was altered');
}

console.log("PASS");