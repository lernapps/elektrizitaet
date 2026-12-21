// Logic of the exercises on the page "Spannungsquellen". Two kinds, chosen by the prop art:
//  - led: a source feeds three LEDs side by side, their triangles pointing up or down. Which LEDs light? Only those whose
//    triangle points the way the technical current runs, out of the plus pole (the long thin plate) through the part.
//  - kette: two or three cells in a row, some turned around. What voltage is between the two free ends? Cells with the
//    same orientation add, a cell turned around subtracts.
// QuellenAufgabe.vue is the input of the task; the explainer checks an answer with check and gives the message of
// reason, which names the mistake and the way, never the result. describe states a task and its solution, about
// what the exercise is; template, params, mistakes and show give a tutor the task once and each number's inputs.
import { fill, fmt, pick, random, round, same } from "./Fluss.ts";
import { type Cell, type Dir, anyDir, chainVolts, ledLit, sumVolts } from "./Strom.ts";
import type { Piece } from "./Quellen.ts";

export type Art = "led" | "kette" | "zweig" | "ziel";

export interface LedTask {
  art: "led";
  /** 1 when the plus pole (the long thin plate) is at the top, -1 when it is at the bottom. */
  plus: Dir;
  /** The way each triangle points: 1 down, -1 up. */
  triangles: Dir[];
  /** Which LEDs light. */
  lit: boolean[];
}
export interface KetteTask {
  art: "kette";
  cells: Cell[];
  /** The voltages offered, in a random order. */
  options: number[];
  /** The voltage between the free ends. */
  result: number;
}
/**
 * zweig: a source and three ways from the top wire to the bottom wire, one of them with two LEDs one above the other.
 * The current must pass both LEDs of that way: if one blocks, both stay dark.
 */
export interface ZweigTask {
  art: "zweig";
  /** 1 when the plus pole (the long thin plate) is at the top, -1 when it is at the bottom. */
  plus: Dir;
  /** Which of the three ways (0, 1, 2 from the left) holds the two LEDs. */
  pair: number;
  /** The way each triangle points, LED 1 to LED 4 from left to right and top to bottom: 1 down, -1 up. */
  triangles: Dir[];
  /** Which LEDs light. */
  lit: boolean[];
}
/** ziel: four batteries in a row; which one must be turned around so that the free ends have the target voltage? */
export interface ZielTask {
  art: "ziel";
  cells: Cell[];
  /** The voltage between the free ends after turning the right battery around. */
  target: number;
  /** The number of the battery to turn, 1 to 4 from the left. */
  turn: number;
}
export type Task = LedTask | KetteTask | ZweigTask | ZielTask;
/** led and zweig: for each LED whether it lights; kette: the voltage in volts; ziel: the number of the battery. */
export type Answer = boolean[] | number;

/** The three ways of a zweig task from left to right, and the LEDs on them: x, y and the way. */
export const WAY_X = [120, 210, 300] as const;
export function zweigLeds(pair: number): { x: number; y: number; way: number }[] {
  return WAY_X.flatMap((x, way) =>
    way === pair
      ? [
          { x, y: 100, way },
          { x, y: 180, way },
        ]
      : [{ x, y: 140, way }],
  );
}

/** A way lets current through only if every LED on it points the way the current runs. */
export function zweigLit(plus: Dir, pair: number, triangles: readonly Dir[]): boolean[] {
  const leds = zweigLeds(pair);
  const open = WAY_X.map((_, way) => leds.every((l, i) => l.way !== way || ledLit(plus, triangles[i]!)));
  return leds.map((l) => open[l.way]!);
}

/** The voltage between the free ends when the battery with the number n (1 to 4) is turned around. */
export function turned(cells: readonly Cell[], n: number): number {
  return round(Math.abs(chainVolts(cells.map((c, i) => (i === n - 1 ? { ...c, plus: -c.plus as Dir } : c)))), 1);
}

export const CELL_VOLTS: readonly number[] = [1.5, 3, 4.5];

interface Props {
  art: Art;
}

function generateLed(rand: () => number): LedTask {
  for (;;) {
    const plus = anyDir(rand);
    const triangles = [anyDir(rand), anyDir(rand), anyDir(rand), anyDir(rand)];
    const lit = triangles.map((t) => ledLit(plus, t));
    const count = lit.filter(Boolean).length;
    if (count >= 1 && count <= 3) return { art: "led", plus, triangles, lit };
  }
}

/** All the voltages one gets by reading the poles of the cells differently, and the cases a learner is likely to take. */
function candidates(cells: readonly Cell[]): number[] {
  const out = new Set<number>();
  for (let mask = 0; mask < 2 ** cells.length; mask++) {
    const sum = cells.reduce((s, c, i) => s + (mask & (1 << i) ? -1 : 1) * c.volts, 0);
    out.add(round(Math.abs(sum), 1));
  }
  out.add(Math.max(...cells.map((c) => c.volts)));
  return [...out];
}

function generateKette(rand: () => number): KetteTask {
  for (;;) {
    const n = pick(rand, [2, 2, 3]);
    const cells: Cell[] = Array.from({ length: n }, () => ({ volts: pick(rand, CELL_VOLTS), plus: anyDir(rand) }));
    if (cells.every((c) => c.plus === cells[0]!.plus)) continue;
    const result = round(Math.abs(chainVolts(cells)), 1);
    // the sum of all voltages is always among the options: it is what one gets when ignoring the poles
    const sum = round(sumVolts(cells), 1);
    const pool = candidates(cells).filter((v) => !same(v, result, 1) && !same(v, sum, 1));
    const wanted = [sum];
    while (wanted.length < 3 && pool.length > 0) wanted.push(pool.splice(Math.floor(rand() * pool.length), 1)[0]!);
    for (let extra = 1.5; wanted.length < 3; extra += 1.5) {
      const v = round(result + extra, 1);
      if (!wanted.some((w) => same(w, v, 1))) wanted.push(v);
    }
    const options = [...wanted, result];
    // in a random order, so that the place of the right one tells nothing
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [options[i], options[j]] = [options[j]!, options[i]!];
    }
    return { art: "kette", cells, options, result };
  }
}

function generateZweig(rand: () => number): ZweigTask {
  for (;;) {
    const plus = anyDir(rand);
    const pair = Math.floor(rand() * 3);
    const triangles = [anyDir(rand), anyDir(rand), anyDir(rand), anyDir(rand)];
    const leds = zweigLeds(pair);
    const onPair = leds.flatMap((l, i) => (l.way === pair ? [triangles[i]!] : []));
    const mixed = onPair[0] !== onPair[1];
    // mostly one LED of the pair points with the current and one against it: then judging each LED alone is wrong
    if (mixed !== rand() < 0.85) continue;
    const lit = zweigLit(plus, pair, triangles);
    const count = lit.filter(Boolean).length;
    if (count >= 1 && count <= 3) return { art: "zweig", plus, pair, triangles, lit };
  }
}

/** The place of the battery to turn for a task number: each block of four numbers has every place once, in a random order. */
function zielPlace(seed: number): number {
  const block = random(1000 + Math.floor((seed - 1) / 4));
  const order = [1, 2, 3, 4];
  for (let i = 3; i > 0; i--) {
    const j = Math.floor(block() * (i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  return order[(((seed - 1) % 4) + 4) % 4]!;
}

function generateZiel(rand: () => number, turn: number): ZielTask {
  for (;;) {
    const cells: Cell[] = Array.from({ length: 4 }, () => ({ volts: pick(rand, CELL_VOLTS), plus: anyDir(rand) }));
    const now = round(Math.abs(chainVolts(cells)), 1);
    const after = [1, 2, 3, 4].map((n) => turned(cells, n));
    // that battery, and only that one, gives a voltage that differs from the voltage now
    const target = after[turn - 1]!;
    if (target === now || after.filter((a) => a === target).length !== 1) continue;
    const task: ZielTask = { art: "ziel", cells, target, turn };
    // a shortcut (the largest battery, the one lying the other way, the one whose voltage is the change) may hit only
    // now and then: the task needs the count of the page
    const shortcut = [largest(task), odd(task), once(task), sumMinus(task)].includes(turn);
    if (shortcut && rand() > 0.15) continue;
    return task;
  }
}

/** The task of a seed. */
export function generate(seed: number, props: Props): Task {
  const rand = random(seed);
  if (props.art === "zweig") return generateZweig(rand);
  if (props.art === "ziel") return generateZiel(rand, zielPlace(seed));
  return props.art === "led" ? generateLed(rand) : generateKette(rand);
}

export function check(task: Task, answer: Answer): boolean {
  if (task.art === "led" || task.art === "zweig")
    return Array.isArray(answer) && answer.length === 4 && answer.every((a, i) => a === task.lit[i]);
  if (task.art === "ziel")
    return (
      typeof answer === "number" &&
      Number.isInteger(answer) &&
      answer >= 1 &&
      answer <= 4 &&
      same(turned(task.cells, answer), task.target, 1)
    );
  return typeof answer === "number" && same(answer, task.result, 1);
}

export function solution(task: Task): Answer {
  if (task.art === "led" || task.art === "zweig") return task.lit;
  return task.art === "ziel" ? task.turn : task.result;
}
/** A wrong answer: every LED the other way round, all the voltages added, or another battery turned. */
export function wrong(task: Task): Answer {
  if (task.art === "led" || task.art === "zweig") return task.lit.map((l) => !l);
  return task.art === "ziel" ? (task.turn % 4) + 1 : sumVolts(task.cells);
}

/** zweig: each LED judged on its own, as if it were alone on its way. */
const eachAlone = (t: ZweigTask): boolean[] => t.triangles.map((d) => ledLit(t.plus, d));
/** ziel: the first battery whose voltage is the largest. */
function largest(t: ZielTask): number {
  const top = Math.max(...t.cells.map((c) => c.volts));
  return t.cells.findIndex((c) => c.volts === top) + 1;
}
/** ziel: the first battery that lies the other way round than most. */
function odd(t: ZielTask): number {
  const right = t.cells.filter((c) => c.plus === 1).length;
  const minority: Dir = right > 2 ? -1 : 1;
  const i = t.cells.findIndex((c) => c.plus === minority);
  return i < 0 ? 1 : i + 1;
}
/** ziel: "all add, the turned one is taken off once": the first battery with sum − its voltage = target. */
function sumMinus(t: ZielTask): number {
  const sum = sumVolts(t.cells);
  const i = t.cells.findIndex((c) => same(sum - c.volts, t.target, 1));
  return i < 0 ? largest(t) : i + 1;
}
/** ziel: the battery whose voltage is the change asked for, forgetting that turning it counts it twice. */
function once(t: ZielTask): number {
  const change = Math.abs(round(Math.abs(chainVolts(t.cells)), 1) - t.target);
  const i = t.cells.findIndex((c) => same(c.volts, change, 1));
  return i < 0 ? largest(t) : i + 1;
}

/**
 * What a learner answers without the page: all LEDs light, each LED of zweig judged alone, all voltages add, or for ziel
 * the largest battery. Every one of them is wrong on most tasks; the tests check each.
 */
export function naiv(task: Task): Answer {
  if (task.art === "led") return [true, true, true, true];
  if (task.art === "zweig") return eachAlone(task);
  if (task.art === "ziel") return largest(task);
  return sumVolts(task.cells);
}
/** More answers without the page, each wrong on most tasks of its kind. */
export const naiveMore: Record<Art, ((task: Task) => Answer)[]> = {
  led: [],
  kette: [],
  zweig: [() => [true, true, true, true], (t) => eachAlone(t as ZweigTask).map((l) => !l)],
  ziel: [(t) => odd(t as ZielTask), (t) => once(t as ZielTask), (t) => sumMinus(t as ZielTask), () => 1],
};

/** The mistake an answer shows, or null when it is right. */
export function diagnose(
  task: Task,
  answer: Answer,
): "all" | "reversed" | "single" | "pair" | "sum" | "orientation" | "turn" | null {
  if (check(task, answer)) return null;
  if (task.art === "ziel") return "turn";
  if (task.art === "zweig") {
    const a = Array.isArray(answer) ? answer : [];
    if (a.length === 4 && a.every(Boolean)) return "all";
    if (a.length === 4 && a.every((x, i) => x === eachAlone(task)[i])) return "pair";
    if (a.length === 4 && a.every((x, i) => x === !eachAlone(task)[i])) return "reversed";
    return "single";
  }
  if (task.art === "led") {
    const a = Array.isArray(answer) ? answer : [];
    if (a.length === 4 && a.every(Boolean)) return "all";
    if (a.length === 4 && a.every((x, i) => x === !task.lit[i])) return "reversed";
    return "single";
  }
  return typeof answer === "number" && same(answer, sumVolts(task.cells), 1) ? "sum" : "orientation";
}

interface DescribeProps {
  art: Art;
  texts: Record<string, string>;
}

/** The app's message for a wrong answer, the text why… of the page for its mistake; undefined for a right one. */
export function reason(task: Task, answer: Answer, props: DescribeProps, _lang?: string): string | undefined {
  const why = diagnose(task, answer);
  const t = props.texts;
  if (why === null) return undefined;
  return {
    all: t["whyAll"],
    reversed: t["whyReversed"],
    single: t["whySingle"],
    pair: t["whyPair"],
    sum: t["whySum"],
    orientation: t["whyOrientation"],
    turn: t["whyTurn"],
  }[why];
}

const WORDS: Record<
  string,
  {
    top: string;
    bottom: string;
    down: string;
    up: string;
    led: string;
    v: string;
    ends: string;
    none: string;
    ledTask: string;
    ketteTask: string;
    ledSolution: string;
    ketteSolution: string;
    cell: string;
    left: string;
    right: string;
    zweigTask: string;
    zweigSolution: string;
    nths: string;
    zielTask: string;
    zielSolution: string;
    battery: string;
  }
> = {
  de: {
    top: "oben",
    bottom: "unten",
    down: "nach unten",
    up: "nach oben",
    led: "LED",
    v: "V",
    ends: "Zwischen den beiden freien Enden",
    none: "keine",
    ledTask:
      "Die Quelle hat eine lange dünne und eine kurze dicke Platte. Die lange dünne Platte liegt {pos}. Vier LEDs liegen nebeneinander zwischen der oberen und der unteren Leitung. Das Dreieck zeigt bei LED 1 {d1}, bei LED 2 {d2}, bei LED 3 {d3}, bei LED 4 {d4}.",
    ketteTask:
      "Die Batterien liegen von links nach rechts hintereinander: {cells}. Zwischen den beiden freien Enden außen liegt eine Spannung.",
    ledSolution:
      "Die lange dünne Platte ist der Pluspol. Der Strom fließt außerhalb der Quelle vom Pluspol durch die Teile zum Minuspol, also in den Zweigen {way}. Es leuchten die LEDs, deren Dreieck so zeigt: {lit}.",
    ketteSolution:
      "Batterien in gleicher Lage addieren sich, eine umgedrehte wirkt gegen die anderen: {calc} = {result} V.",
    cell: "{v} V, lange dünne Platte {side}",
    left: "links",
    right: "rechts",
    zweigTask:
      "Die lange dünne Platte der Quelle liegt {pos}. Drei Wege führen nebeneinander von der oberen zur unteren Leitung. Auf dem {nth} Weg liegen zwei LEDs übereinander, auf den anderen je eine. Das Dreieck zeigt bei LED 1 {d1}, bei LED 2 {d2}, bei LED 3 {d3}, bei LED 4 {d4}.",
    zweigSolution:
      "Der Strom fließt in den Wegen {way}. Ein Weg leitet nur, wenn jede LED darauf so zeigt; sonst bleiben alle LEDs dieses Wegs dunkel. Es leuchten: {lit}.",
    nths: "ersten|zweiten|dritten",
    zielTask:
      "Vier Batterien liegen von links nach rechts hintereinander: {cells}. Gesucht ist die Batterie, nach deren Umdrehen {T} V zwischen den freien Enden liegen.",
    zielSolution:
      "Batterie {n} umdrehen: Dann liegen {calc} = {T} V zwischen den freien Enden. Jede andere Batterie gibt eine andere Spannung.",
    battery: "Batterie",
  },
  en: {
    top: "at the top",
    bottom: "at the bottom",
    down: "down",
    up: "up",
    led: "LED",
    v: "V",
    ends: "Between the two free ends",
    none: "none",
    ledTask:
      "The source has a longer thin line and a short thick plate. The longer thin line is {pos}. Four LEDs sit side by side between the top and the bottom wire. The triangle of LED 1 points {d1}, that of LED 2 {d2}, that of LED 3 {d3}, that of LED 4 {d4}.",
    ketteTask:
      "The batteries are in series from left to right: {cells}. There is a voltage between the two free ends on the outside.",
    ledSolution:
      "The longer thin line is the positive terminal. Outside the source the current runs from the positive terminal through the parts to the negative terminal, so {way} in the branches. The LEDs whose triangle points that way light: {lit}.",
    ketteSolution:
      "Batteries in the same position add up, one turned around works against the others: {calc} = {result} V.",
    cell: "{v} V, longer thin line {side}",
    left: "on the left",
    right: "on the right",
    zweigTask:
      "The longer thin line of the source is {pos}. Three branches lead side by side from the top wire to the bottom wire. On the {nth} branch two LEDs sit one above the other, on the others one each. The triangle of LED 1 points {d1}, that of LED 2 {d2}, that of LED 3 {d3}, that of LED 4 {d4}.",
    zweigSolution:
      "The current flows {way} in the branches. A branch conducts only if every LED on it points that way; otherwise all LEDs of that branch stay dark. These light: {lit}.",
    nths: "first|second|third",
    zielTask:
      "Four batteries are in series from left to right: {cells}. Which battery, turned around, gives {T} V between the free ends?",
    zielSolution:
      "Turn battery {n} around: then there are {calc} = {T} V between the free ends. Any other battery gives another voltage.",
    battery: "Battery",
  },
};

const words = (lang: string) => WORDS[lang] ?? WORDS["de"]!;
const names = (list: boolean[], w: { led: string }) =>
  list.flatMap((l, i) => (l ? [`${w.led} ${i + 1}`] : [])).join(", ");

/** The calculation of cells in series as the page teaches it: the larger side first, the other taken off. */
function calcOf(cells: readonly Cell[], sep: string): string {
  const side = chainVolts(cells) >= 0 ? 1 : -1;
  return (
    cells
      .filter((c) => c.plus === side)
      .map((c) => fmt(c.volts, 1, sep))
      .join(" + ") +
    cells
      .filter((c) => c.plus !== side)
      .map((c) => ` − ${fmt(c.volts, 1, sep)}`)
      .join("")
  );
}

/** The task as the learner sees it, and its solution, in the language lang. */
export function describe(task: Task, props: DescribeProps, lang: string) {
  const w = words(lang);
  const sep = props.texts["decimal"]!;
  const head = props.texts["task"]!;
  const dir = (d: Dir | undefined) => (d === 1 ? w.down : w.up);
  if (task.art === "led" || task.art === "zweig") {
    const values = {
      pos: task.plus === 1 ? w.top : w.bottom,
      nth: task.art === "zweig" ? w.nths.split("|")[task.pair]! : "",
      d1: dir(task.triangles[0]),
      d2: dir(task.triangles[1]),
      d3: dir(task.triangles[2]),
      d4: dir(task.triangles[3]),
    };
    const way = task.plus === 1 ? w.down : w.up;
    const lit = task.lit.some(Boolean) ? names(task.lit, w) : w.none;
    return task.art === "led"
      ? { task: `${head}\n\n${fill(w.ledTask, values)}`, solution: fill(w.ledSolution, { way, lit }) }
      : { task: `${head}\n\n${fill(w.zweigTask, values)}`, solution: fill(w.zweigSolution, { way, lit }) };
  }
  const cells = task.cells
    .map((c) => fill(w.cell, { v: fmt(c.volts, 1, sep), side: c.plus === 1 ? w.right : w.left }))
    .join("; ");
  if (task.art === "ziel") {
    const after = task.cells.map((c, i) => (i === task.turn - 1 ? { ...c, plus: -c.plus as Dir } : c));
    const T = fmt(task.target, 1, sep);
    return {
      task: `${fill(head, { T })}\n\n${fill(w.zielTask, { cells, T })}`,
      solution: fill(w.zielSolution, { n: String(task.turn), calc: calcOf(after, sep), T }),
    };
  }
  const options = task.options.map((o) => `${fmt(o, 1, sep)} ${w.v}`).join(", ");
  return {
    task: `${head}\n\n${fill(w.ketteTask, { cells })} ${options}.`,
    solution: fill(w.ketteSolution, { calc: calcOf(task.cells, sep), result: fmt(task.result, 1, sep) }),
  };
}

/** The task as a learner reads it: the prop task. The inputs of a task are the values below. */
export function template(props: DescribeProps, _lang: string): string {
  return props.texts["task"]!;
}

/** What sets a task: the long plate and the triangles, or the cells; the same names for every task of a block. */
export function params(task: Task, _props: DescribeProps, lang: string): Record<string, number | string> {
  const w = words(lang);
  const dir = (d: Dir | undefined) => (d === 1 ? w.down : w.up);
  if (task.art === "led" || task.art === "zweig") {
    const base: Record<string, number | string> = {
      Pluspol: task.plus === 1 ? w.top : w.bottom,
      LED1: dir(task.triangles[0]),
      LED2: dir(task.triangles[1]),
      LED3: dir(task.triangles[2]),
      LED4: dir(task.triangles[3]),
    };
    return task.art === "zweig" ? { ...base, Weg: task.pair + 1 } : base;
  }
  const cell = (i: number) =>
    task.cells[i] ? `${task.cells[i]!.volts} V, ${task.cells[i]!.plus === 1 ? w.right : w.left}` : "-";
  if (task.art === "ziel")
    return { Zelle1: cell(0), Zelle2: cell(1), Zelle3: cell(2), Zelle4: cell(3), T: task.target };
  return { Zelle1: cell(0), Zelle2: cell(1), Zelle3: cell(2) };
}

/**
 * The answer each typical mistake of about.mistakes gives, in the order of about.mistakes: all LEDs light, every LED the
 * other way round, each LED of a way judged alone, all voltages added, a cell read the wrong way round, the battery whose
 * voltage is the change (each undefined where it is no fixed answer of the task).
 */
export function mistakes(task: Task, _props?: DescribeProps): (Answer | undefined)[] {
  if (task.art === "led")
    return [[true, true, true, true], task.lit.map((l) => !l), undefined, undefined, undefined, undefined];
  if (task.art === "zweig") {
    const alone = eachAlone(task);
    const pair = alone.every((a, i) => a === task.lit[i]) ? undefined : alone;
    return [[true, true, true, true], task.lit.map((l) => !l), pair, undefined, undefined, undefined];
  }
  if (task.art === "ziel") {
    const n = once(task);
    return [undefined, undefined, undefined, undefined, undefined, check(task, n) ? undefined : n];
  }
  return [undefined, undefined, undefined, sumVolts(task.cells), undefined, undefined];
}

/** An answer as the learner gives it. */
export function show(answer: Answer, task: Task, props: DescribeProps, lang: string): string {
  const w = words(lang);
  if (Array.isArray(answer)) return answer.some(Boolean) ? names(answer, w) : w.none;
  if (task.art === "ziel") return `${w.battery} ${answer}`;
  return `${fmt(answer, 1, props.texts["decimal"]!)} ${w.v}`;
}

export const about = {
  task: {
    de: "Aufgaben zu Spannungsquellen. „zweig“: Das Kind sieht eine Quelle und drei Wege mit vier LEDs, auf einem Weg zwei LEDs übereinander, und sagt, welche leuchten. „ziel“: Es sieht vier Batterien hintereinander und wählt die Batterie, nach deren Umdrehen die verlangte Spannung zwischen den freien Enden liegt. (Ältere Arten: „led“ mit vier einzelnen LEDs, „kette“ mit der Spannung einer Reihe.)",
    en: "Exercises on voltage sources. “zweig”: the child sees a source and three ways with four LEDs, two of them one above the other on one way, and says which light. “ziel”: it sees four batteries in series and picks the battery that, turned around, gives the voltage asked for between the free ends. (Older kinds: “led” with four single LEDs, “kette” with the voltage of a row.)",
  },
  answer: {
    de: "zweig und led: je LED ein Knopf („leuchtet“ oder „bleibt dunkel“). ziel: eine der vier Batterien wählen. kette: eine Spannung aus vier Werten wählen. Dann „Prüfen“ unter der Zeichnung.",
    en: "zweig and led: one button per LED (“lights” or “stays dark”). ziel: choose one of the four batteries. kette: choose one voltage of four. Then “Check” below the drawing.",
  },
  correct: {
    de: "Der Strom fließt außerhalb der Quelle vom Pluspol (lange dünne Platte) durch die Teile zum Minuspol. Eine LED lässt ihn nur in Richtung ihres Dreiecks durch; zwei LEDs auf einem Weg leuchten nur, wenn beide so zeigen. Batterien hintereinander: Summe der Platten rechts, Summe der Platten links, die kleinere von der größeren abziehen; eine umgedrehte Batterie wechselt die Seite.",
    en: "Outside the source the current flows from the plus pole (long thin plate) through the parts to the minus pole. An LED lets it through only in the direction of its triangle; two LEDs on one way light only if both point that way. Batteries in series: sum of the plates on the right, sum of the plates on the left, take the smaller from the larger; a battery turned around changes sides.",
  },
  mistakes: [
    {
      de: "Alle LEDs leuchten lassen. Eine LED lässt den Strom nur in Richtung ihres Dreiecks durch.",
      en: "Letting all LEDs light. An LED passes current only in the direction of its triangle.",
    },
    {
      de: "Die Stromrichtung vertauscht (vom Minuspol zum Pluspol gedacht): genau die falschen LEDs leuchten.",
      en: "The current direction swapped (thought from the minus pole to the plus pole): exactly the wrong LEDs light.",
    },
    {
      de: "zweig: Jede LED für sich beurteilt. Liegen zwei LEDs auf einem Weg und zeigt eine gegen den Strom, bleiben beide dunkel.",
      en: "zweig: Judged each LED on its own. If two LEDs are on one way and one points against the current, both stay dark.",
    },
    {
      de: "kette: Alle Spannungen addiert und die Lage der Batterien nicht beachtet.",
      en: "kette: Added all voltages and ignored how the batteries lie.",
    },
    {
      de: "kette: Eine Batterie in der falschen Lage gezählt (addiert statt abgezogen oder umgekehrt).",
      en: "kette: Counted a battery in the wrong position (added instead of subtracted or the other way round).",
    },
    {
      de: "ziel: Die Batterie gewählt, deren Spannung der verlangte Unterschied ist. Beim Umdrehen wechselt sie die Seite: Sie fällt auf der einen Seite weg und kommt auf der anderen dazu.",
      en: "ziel: Chose the battery whose voltage is the change asked for. Turned around it changes sides: it leaves one side and joins the other.",
    },
  ],
};

/** The pieces of wire with the current in them after a right answer on a led or zweig task, as for the picture of the sources. */
export const LED_X = [120, 180, 240, 300] as const;
export function demo(task: LedTask | ZweigTask): Piece[] {
  const xs =
    task.art === "led"
      ? LED_X.filter((_, i) => task.lit[i])
      : [...new Set(zweigLeds(task.pair).flatMap((l, i) => (task.lit[i] ? [l.x] : [])))];
  if (xs.length === 0) return [];
  const far = Math.max(...xs);
  const down = task.plus === 1;
  const order = <T>(list: T[]): T[] => (down ? list : [...list].reverse());
  const arrow = (x1: number, y1: number, x2: number, y2: number) =>
    down ? ([x1, y1, x2, y2] as const) : ([x2, y2, x1, y1] as const);
  const out: Piece[] = [
    {
      points: order([
        [50, 111],
        [50, 40],
        [far, 40],
      ]),
      stufe: 1,
      arrow: arrow(50, 40, far, 40),
    },
    {
      points: order([
        [far, 240],
        [50, 240],
        [50, 149],
      ]),
      stufe: 1,
      arrow: arrow(far, 240, 50, 240),
    },
  ];
  for (const x of xs)
    out.push({
      points: order([
        [x, 40],
        [x, 240],
      ]),
      stufe: 1,
      arrow: arrow(x, 60, x, 100),
    });
  return out;
}
