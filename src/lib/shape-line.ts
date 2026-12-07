/**
 * Keep a short word from sitting at the end of a line, and keep the final
 * word with the one before it. Non-breaking spaces are display-only.
 */
export function shapeLine(text: string): string {
  const glued = text.replace(
    /(^|\s)(\S{1,3})\s+(?=\S)/g,
    (_match, lead: string, word: string) => `${lead}${word}\u00A0`,
  );
  return glued.replace(/ ([^\s]+)$/, "\u00A0$1");
}

/**
 * Join the last `count` words with non-breaking spaces so the final line
 * of a block cannot end on one or two words. Display-only; the words
 * themselves are unchanged. Used alongside text-wrap: pretty / balance,
 * which iOS Safari does not apply the same way.
 */
export function keepLastWordsTogether(text: string, count = 3): string {
  const words = text.trim().split(/ +/);
  if (words.length <= 1) return text;
  const n = Math.min(count, words.length);
  const head = words.slice(0, words.length - n);
  const tail = words.slice(words.length - n).join("\u00A0");
  return head.length ? `${head.join(" ")} ${tail}` : tail;
}
