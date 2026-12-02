// Pure markdown-table helpers (no DOM), so they can be unit tested.

const ws = (c: string | undefined) => c === " " || c === "\t";

/** [from, to) of each cell's trimmed source text inside a table row line; `\|` does not split. */
export function cellSpans(line: string): [number, number][] {
  let a = 0, b = line.length;
  while (a < b && ws(line[a])) a++;
  while (b > a && ws(line[b - 1])) b--;
  if (line[a] === "|") a++;
  if (b > a && line[b - 1] === "|" && line[b - 2] !== "\\") b--;
  const spans: [number, number][] = [];
  for (let i = a, start = a; i <= b; i++) {
    if (i < b && (line[i] !== "|" || line[i - 1] === "\\")) continue;
    let s = start, e = i;
    while (s < e && ws(line[s])) s++;
    while (e > s && ws(line[e - 1])) e--;
    spans.push([s, e]);
    start = i + 1;
  }
  return spans;
}

export const splitRow = (line: string) => cellSpans(line).map(([a, b]) => line.slice(a, b).replace(/\\\|/g, "|"));

/** Text typed in a cell -> cell source: one line, unescaped pipes escaped. */
export const cellSource = (typed: string) => typed.replace(/\s*\n\s*/g, " ").trim().replace(/(?<!\\)\|/g, "\\|");
