// Logic of the flow picture (the dots in the wires) and the helpers all interactive exercises share: seeded random
// numbers, rounding, number format and text filling.

/** A deterministic random number generator (mulberry32). */
export function random(seed: number): () => number {
  let s = Math.trunc(seed) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const pick = <T>(rand: () => number, xs: readonly T[]): T => xs[Math.floor(rand() * xs.length)]!;

export const round = (x: number, decimals: number) => Math.round(x * 10 ** decimals) / 10 ** decimals;
/** Whether a value is exactly what its rounded display shows. */
export const nice = (x: number, decimals: number) => Math.abs(x - round(x, decimals)) < 1e-9;
/** Whether two values show the same when rounded to the decimals. */
export const same = (x: number, y: number, decimals: number) =>
  Math.abs(round(x, decimals) - round(y, decimals)) < 1e-9;

/** A number as text with the decimal separator of the language, without trailing zeros. */
export const fmt = (x: number, decimals: number, separator: string) =>
  String(Number(x.toFixed(decimals))).replace(".", separator);

/** Replaces {name} in a text by the values. */
export const fill = (text: string, values: Record<string, string>) =>
  Object.entries(values).reduce((s, [k, v]) => s.replaceAll(`{${k}}`, v), text);

/**
 * How the current looks: the dots lie closer and run faster the larger the current is, relative to the largest
 * current of the exercise. So the picture says "more" and "less" even when it stands still.
 */
export function flow(current: number, scale: number) {
  const level = Math.max(0, Math.min(1, current / scale));
  const gap = 46 - 36 * level;
  const speed = 12 + 90 * level;
  return { gap, period: gap + 0.1, seconds: (gap + 0.1) / speed };
}

/** The straight pieces of a wire path written with absolute M, L, H and V commands. */
export function segments(d: string): { x1: number; y1: number; x2: number; y2: number }[] {
  const out: { x1: number; y1: number; x2: number; y2: number }[] = [];
  const tokens = d.match(/[MLHV]|-?\d+(?:\.\d+)?/g) ?? [];
  let x = 0;
  let y = 0;
  let cmd = "M";
  for (let i = 0; i < tokens.length;) {
    const t = tokens[i]!;
    if (/[MLHV]/.test(t)) {
      cmd = t;
      i++;
      continue;
    }
    const nx = cmd === "V" ? x : Number(tokens[i]);
    const ny = cmd === "H" ? y : cmd === "V" ? Number(tokens[i]) : Number(tokens[i + 1]);
    i += cmd === "H" || cmd === "V" ? 1 : 2;
    if (cmd !== "M") out.push({ x1: x, y1: y, x2: nx, y2: ny });
    else cmd = "L";
    x = nx;
    y = ny;
  }
  return out;
}

/**
 * Where the arrowhead of a wire sits and which way it points: at a share of its longest piece (the middle by default), in the direction the
 * path is drawn, which is the direction of the current (from the plus pole through the parts to the minus pole).
 */
export function arrowOn(d: string, share = 0.5): { x: number; y: number; deg: number } {
  const all = segments(d);
  const len = (s: (typeof all)[number]) => Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
  const s = all.reduce((a, b) => (len(b) > len(a) ? b : a), all[0] ?? { x1: 0, y1: 0, x2: 1, y2: 0 });
  return {
    x: s.x1 + (s.x2 - s.x1) * share,
    y: s.y1 + (s.y2 - s.y1) * share,
    deg: (Math.atan2(s.y2 - s.y1, s.x2 - s.x1) * 180) / Math.PI,
  };
}

/**
 * A number as a learner types it: with a comma or a point, a leading + or minus (also the typographic minus), spaces and a
 * unit after it ("0,3 A", "+6", "−2", "6 e"). Undefined when it holds no number.
 */
export function readNumber(typed: string): number | undefined {
  const match = typed
    .trim()
    .replace(/[−–]/g, "-")
    .replace(/\s+/g, "")
    .match(/^([+-]?\d+(?:[.,]\d+)?|[+-]?[.,]\d+)/);
  if (match === null) return undefined;
  const number = Number(match[1]!.replace(",", "."));
  return Number.isNaN(number) ? undefined : number;
}
