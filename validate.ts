export function validateSentence(text: string): string {
  if (text.length < 1 || text.length > 199 || text !== text.trimEnd()) {
    throw new Error(
      `Excuse must be 1-199 characters with no trailing whitespace, got ${text.length}.`,
    );
  }

  return text;
}