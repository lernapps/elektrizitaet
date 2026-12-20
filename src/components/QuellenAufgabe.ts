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

export type Art = "led" | "kette";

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
export type Task = LedTask | KetteTask;
/** led: for each LED whether it lights; kette: the voltage in volts. */
export type Answer = boolean[] | number;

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

/** The task of a seed. */
export function generate(seed: number, props: Props): Task {
  const rand = random(seed);
  return props.art === "led" ? generateLed(rand) : generateKette(rand);
}

export function check(task: Task, answer: Answer): boolean {
  if (task.art === "led")
    return Array.isArray(answer) && answer.length === 4 && answer.every((a, i) => a === task.lit[i]);
  return typeof answer === "number" && same(answer, task.result, 1);
}

export const solution = (task: Task): Answer => (task.art === "led" ? task.lit : task.result);
/** A wrong answer: every LED the other way round, or all the voltages added. */
export const wrong = (task: Task): Answer => (task.art === "led" ? task.lit.map((l) => !l) : sumVolts(task.cells));

/** What a learner who ignores the poles and the direction of the LED answers: all LEDs light, all voltages add. */
export const naiv = (task: Task): Answer => (task.art === "led" ? [true, true, true, true] : sumVolts(task.cells));

/** The mistake an answer shows, or null when it is right. */
export function diagnose(task: Task, answer: Answer): "all" | "reversed" | "single" | "sum" | "orientation" | null {
  if (check(task, answer)) return null;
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
    sum: t["whySum"],
    orientation: t["whyOrientation"],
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
      "The source has a long thin plate and a short thick plate. The long thin plate is {pos}. Four LEDs sit side by side between the top and the bottom wire. The triangle of LED 1 points {d1}, that of LED 2 {d2}, that of LED 3 {d3}, that of LED 4 {d4}.",
    ketteTask:
      "The batteries are in series from left to right: {cells}. There is a voltage between the two free ends on the outside.",
    ledSolution:
      "The long thin plate is the plus pole. Outside the source the current runs from the plus pole through the parts to the minus pole, so {way} in the branches. The LEDs whose triangle points that way light: {lit}.",
    ketteSolution:
      "Batteries in the same position add up, one turned around works against the others: {calc} = {result} V.",
    cell: "{v} V, long thin plate {side}",
    left: "on the left",
    right: "on the right",
  },
};

const words = (lang: string) => WORDS[lang] ?? WORDS["de"]!;
const names = (list: boolean[], w: { led: string }) =>
  list.flatMap((l, i) => (l ? [`${w.led} ${i + 1}`] : [])).join(", ");

/** The task as the learner sees it, and its solution, in the language lang. */
export function describe(task: Task, props: DescribeProps, lang: string) {
  const w = words(lang);
  const sep = props.texts["decimal"]!;
  const head = props.texts["task"]!;
  if (task.art === "led") {
    const text = fill(w.ledTask, {
      pos: task.plus === 1 ? w.top : w.bottom,
      d1: task.triangles[0] === 1 ? w.down : w.up,
      d2: task.triangles[1] === 1 ? w.down : w.up,
      d3: task.triangles[2] === 1 ? w.down : w.up,
      d4: task.triangles[3] === 1 ? w.down : w.up,
    });
    const way = task.plus === 1 ? w.down : w.up;
    return { task: `${head}\n\n${text}`, solution: fill(w.ledSolution, { way, lit: names(task.lit, w) }) };
  }
  const cells = task.cells
    .map((c) => fill(w.cell, { v: fmt(c.volts, 1, sep), side: c.plus === 1 ? w.right : w.left }))
    .join("; ");
  // the cells in the majority position add, the others are taken off: the result is never negative
  const side = chainVolts(task.cells) >= 0 ? 1 : -1;
  const calc =
    task.cells
      .filter((c) => c.plus === side)
      .map((c) => fmt(c.volts, 1, sep))
      .join(" + ") +
    task.cells
      .filter((c) => c.plus !== side)
      .map((c) => ` − ${fmt(c.volts, 1, sep)}`)
      .join("");
  const options = task.options.map((o) => `${fmt(o, 1, sep)} ${w.v}`).join(", ");
  return {
    task: `${head}\n\n${fill(w.ketteTask, { cells })} ${options}.`,
    solution: fill(w.ketteSolution, { calc, result: fmt(task.result, 1, sep) }),
  };
}

/** The task as a learner reads it: the prop task. The inputs of a task are the values below. */
export function template(props: DescribeProps, _lang: string): string {
  return props.texts["task"]!;
}

/** What sets a task: for led where the long plate is and the triangles, for kette the cells; the same names every time. */
export function params(task: Task, _props: DescribeProps, lang: string): Record<string, number | string> {
  const w = words(lang);
  if (task.art === "led") {
    return {
      Pluspol: task.plus === 1 ? w.top : w.bottom,
      LED1: task.triangles[0] === 1 ? w.down : w.up,
      LED2: task.triangles[1] === 1 ? w.down : w.up,
      LED3: task.triangles[2] === 1 ? w.down : w.up,
      LED4: task.triangles[3] === 1 ? w.down : w.up,
    };
  }
  const cell = (i: number) =>
    task.cells[i] ? `${task.cells[i]!.volts} V, ${task.cells[i]!.plus === 1 ? w.right : w.left}` : "-";
  return { Zelle1: cell(0), Zelle2: cell(1), Zelle3: cell(2) };
}

/**
 * The answer each typical mistake of about.mistakes gives, in the order of about.mistakes: all LEDs light, every LED the
 * other way round, all voltages added, a cell read the wrong way round (many answers: none).
 */
export function mistakes(task: Task, _props?: DescribeProps): (Answer | undefined)[] {
  if (task.art === "led") return [[true, true, true, true], task.lit.map((l) => !l), undefined, undefined];
  return [undefined, undefined, sumVolts(task.cells), undefined];
}

/** An answer as the learner gives it. */
export function show(answer: Answer, _task: Task, props: DescribeProps, lang: string): string {
  const w = words(lang);
  if (Array.isArray(answer)) return answer.some(Boolean) ? names(answer, w) : w.none;
  return `${fmt(answer, 1, props.texts["decimal"]!)} ${w.v}`;
}

export const about = {
  task: {
    de: "Zwei Arten von Aufgaben zu Spannungsquellen. Bei „led“ sieht das Kind eine Quelle und vier LEDs und sagt, welche leuchten. Bei „kette“ sieht es zwei oder drei Zellen hintereinander und wählt die Spannung zwischen den freien Enden.",
    en: "Two kinds of exercises on voltage sources. In “led” the child sees a source and four LEDs and says which ones light. In “kette” it sees two or three cells in a row and chooses the voltage between the free ends.",
  },
  answer: {
    de: "led: je LED ein Knopf („leuchtet“ oder „bleibt dunkel“). kette: eine Spannung aus vier Werten wählen. Dann „Prüfen“ unter der Zeichnung.",
    en: "led: one button per LED (“lights” or “stays dark”). kette: choose one voltage of four. Then “Check” below the drawing.",
  },
  correct: {
    de: "led: Es leuchten die LEDs, deren Dreieck in die technische Stromrichtung zeigt, vom Pluspol (lange dünne Platte) durch das Teil zum Minuspol. kette: Zellen in gleicher Lage addieren sich, eine umgedrehte Zelle zieht ihre Spannung ab.",
    en: "led: The LEDs light whose triangle points the technical current direction, from the plus pole (long thin plate) through the part to the minus pole. kette: Cells in the same position add up, a cell turned around subtracts its voltage.",
  },
  mistakes: [
    {
      de: "led: Alle LEDs leuchten lassen. Eine LED lässt den Strom nur in Richtung ihres Dreiecks durch.",
      en: "led: Letting all LEDs light. An LED passes current only in the direction of its triangle.",
    },
    {
      de: "led: Die Stromrichtung vertauscht (vom Minuspol zum Pluspol gedacht): genau die falschen LEDs leuchten.",
      en: "led: The current direction swapped (thought from the minus pole to the plus pole): exactly the wrong LEDs light.",
    },
    {
      de: "kette: Alle Spannungen addiert und die Lage der Zellen nicht beachtet.",
      en: "kette: Added all voltages and ignored how the cells lie.",
    },
    {
      de: "kette: Eine Zelle in der falschen Lage gezählt (addiert statt abgezogen oder umgekehrt).",
      en: "kette: Counted a cell in the wrong position (added instead of subtracted or the other way round).",
    },
  ],
};

/** The pieces of wire with the current in them after a right answer on a led task, as for the picture of the sources. */
export const LED_X = [120, 180, 240, 300] as const;
export function demo(task: LedTask): Piece[] {
  const xs = LED_X.filter((_, i) => task.lit[i]);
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
