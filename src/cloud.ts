/** The one range that differs between two texts, as an editor change (what's around it stays put). */
export function changedRange(old: string, next: string) {
  let from = 0, end = 0;
  const max = Math.min(old.length, next.length);
  while (from < max && old[from] === next[from]) from++;
  while (end < max - from && old[old.length - 1 - end] === next[next.length - 1 - end]) end++;
  return { from, to: old.length - end, insert: next.slice(from, next.length - end) };
}
