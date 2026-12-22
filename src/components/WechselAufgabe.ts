// Logic of the exercises on the page "Gleich- und Wechselstrom". Two kinds, chosen by the prop art:
//  - leds: a source drives two LEDs side by side, their triangles the same way or opposite ways. For each LED: does it light all the time, does it
//    blink with the source, or does it stay dark? A direct voltage keeps its direction: one LED lights, the other stays dark.
//    An alternating voltage changes it: both LEDs blink, in turn.
//  - kurven: four curves of a voltage over the time. Which show an alternating voltage? Those that cross the zero line:
//    their current changes direction. A curve that only wobbles above the zero line, or sinks slowly, keeps its direction.
//  - frequenz: one curve of an alternating voltage over a few seconds. Which frequency does the source have? Count the whole
//    cycles (a crest and a trough) and divide by the time. The time axis carries the seconds; the text names no number of it.
// WechselAufgabe.vue is the input of the task; the explainer checks an answer with check and gives the message of reason,
// which names the mistake and the way, never the result. describe states a task and its solution, about what the exercise
// is; template, params, mistakes and show give a tutor the task once and each number's inputs.
import { fill, fmt, pick, random, same } from "./Fluss.ts";
import { type Dir, type Wave, alternates, anyDir, ledLit } from "./Strom.ts";

export type Art = "leds" | "kurven" | "frequenz";
/** What a LED does: lights all the time, blinks with the source, stays dark. */
export type Does = "immer" | "wechselnd" | "dunkel";
export const DOES: readonly Does[] = ["immer", "wechselnd", "dunkel"];

export interface LedsTask {
  art: "leds";
  alternating: boolean;
  /** The frequency of an alternating source in hertz (0 for a direct source). */
  f: number;
  /** The direction of a direct voltage: 1 when the plus pole is at the top. */
  sign: Dir;
  /** The triangle of each of the two LEDs: 1 down, -1 up. They are opposite. */
  triangles: [Dir, Dir];
  /** What each LED does. */
  does: [Does, Does];
}
export interface Curve {
  kind: Wave;
  /** The sign of a constant or falling curve. */
  sign: Dir;
  /** The length of a period in milliseconds. */
  period: number;
}
export interface KurvenTask {
  art: "kurven";
  curves: Curve[];
  /** Which curves show an alternating voltage. */
  alternating: boolean[];
}
export interface FrequenzTask {
  art: "frequenz";
  /** The shape of the curve. */
  kind: "sinus" | "rechteck";
  /** The frequency in hertz. */
  f: number;
  /** How many seconds the time axis shows. */
  seconds: number;
  /** The frequencies offered, in a random order. */
  options: number[];
}
export type Task = LedsTask | KurvenTask | FrequenzTask;
/** leds: what each LED does; kurven: for each curve whether it is alternating; frequenz: the frequency in hertz. */
export type Answer = Does[] | boolean[] | number;

/** The curves of frequenz: the time shown and the frequency, always a whole number of cycles. */
export const FREQUENZ_CASES: readonly (readonly [number, number])[] = [
  [2, 0.5],
  [2, 1],
  [2, 1.5],
  [2, 2],
  [4, 0.25],
  [4, 0.5],
  [4, 0.75],
  [4, 1],
  [4, 1.25],
  [4, 1.5],
  [4, 2],
];

interface Props {
  art: Art;
}

/** What a LED does with a source: a direct voltage lights the LED whose triangle points the way of the current. */
export function doesLed(alternating: boolean, sign: Dir, triangle: Dir): Does {
  if (alternating) return "wechselnd";
  return ledLit(sign, triangle) ? "immer" : "dunkel";
}

function generateLeds(rand: () => number): LedsTask {
  // a fifth of the tasks have an alternating source; the triangles point opposite ways or the same way, so that each of
  // the five answers (one LED lights, the other, both, none, both blink) is right about equally often
  const alternating = rand() < 0.2;
  const sign = anyDir(rand);
  const first = anyDir(rand);
  const second: Dir = rand() < 0.5 ? first : first === 1 ? -1 : 1;
  const triangles: [Dir, Dir] = [first, second];
  const f = alternating ? pick(rand, [0.5, 1, 1.5]) : 0;
  const does: [Does, Does] = [doesLed(alternating, sign, triangles[0]), doesLed(alternating, sign, triangles[1])];
  return { art: "leds", alternating, f, sign, triangles, does };
}

const PERIODS = [15, 20, 30];
function generateKurven(rand: () => number): KurvenTask {
  const count = pick(rand, [1, 2]);
  const kinds: Wave[] = Array.from({ length: count }, () => pick(rand, ["sinus", "rechteck"] as const));
  // a wobble above the zero line is always among the curves: it looks like an alternating voltage and is none
  kinds.push("pulsierend");
  const rest: Wave[] = ["konstant", "fallend", "konstant"];
  while (kinds.length < 4) kinds.push(rest[kinds.length - count - 1]!);
  for (let i = kinds.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [kinds[i], kinds[j]] = [kinds[j]!, kinds[i]!];
  }
  // a falling line is drawn above the zero line: its voltage really falls
  const curves: Curve[] = kinds.map((kind) => ({
    kind,
    sign: kind === "fallend" ? 1 : anyDir(rand),
    period: pick(rand, PERIODS),
  }));
  return { art: "kurven", curves, alternating: curves.map((c) => alternates(c.kind)) };
}

/**
 * The frequencies offered: the right one and three of the typical mistakes, each a multiple of a quarter hertz: the number
 * of cycles in the whole time (not divided by the time), the time of one cycle, two cycles a second (both directions
 * counted), half of the cycles in the whole time; and always half of the right one.
 */
export function frequenzOptions(f: number, seconds: number): number[] {
  // half of the right one is always there, so that the smallest number is never the right one
  const out = [f, f / 2];
  for (const v of [f * seconds, 1 / f, 2 * f, (f * seconds) / 2, 3 * f])
    if (out.length < 4 && Number.isInteger(v * 4) && !out.some((o) => same(o, v, 3))) out.push(v);
  return out;
}

/** A random order of 0 to 3 for each block of four task numbers: the right option takes each place once per block. */
function placeOf(seed: number): number {
  const block = random(2000 + Math.floor((seed - 1) / 4));
  const order = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) {
    const j = Math.floor(block() * (i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  return order[(((seed - 1) % 4) + 4) % 4]!;
}

function generateFrequenz(rand: () => number, place: number): FrequenzTask {
  const [seconds, f] = pick(rand, FREQUENZ_CASES);
  const kind = pick(rand, ["sinus", "rechteck"] as const);
  const wrongOnes = frequenzOptions(f, seconds).slice(1);
  for (let i = wrongOnes.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [wrongOnes[i], wrongOnes[j]] = [wrongOnes[j]!, wrongOnes[i]!];
  }
  const options = [...wrongOnes.slice(0, place), f, ...wrongOnes.slice(place)];
  return { art: "frequenz", kind, f, seconds, options };
}

/** The task of a seed. */
export function generate(seed: number, props: Props): Task {
  const rand = random(seed);
  if (props.art === "frequenz") return generateFrequenz(rand, placeOf(seed));
  return props.art === "leds" ? generateLeds(rand) : generateKurven(rand);
}

const sameList = <T>(a: readonly T[], b: readonly T[]) => a.length === b.length && a.every((x, i) => x === b[i]);

export function check(task: Task, answer: Answer): boolean {
  if (task.art === "frequenz") return typeof answer === "number" && same(answer, task.f, 3);
  return (
    Array.isArray(answer) &&
    sameList(answer as unknown[], (task.art === "leds" ? task.does : task.alternating) as unknown[])
  );
}
export function solution(task: Task): Answer {
  if (task.art === "frequenz") return task.f;
  return task.art === "leds" ? task.does : task.alternating;
}
/** A wrong answer: one LED blinking and one lighting; every curve the other way; the cycles of the whole time. */
export function wrong(task: Task): Answer {
  if (task.art === "frequenz") return task.f * task.seconds;
  // one LED blinks and the other lights all the time: never right, whatever the source
  return task.art === "leds" ? ["wechselnd", "immer"] : task.alternating.map((a) => !a);
}

/**
 * What a learner who has not met the page answers. leds: a lamp lights when a source is connected, so both LEDs light all
 * the time. kurven: "wavy means alternating": every curve that is not a straight line.
 */
export function naiv(task: Task): Answer {
  if (task.art === "frequenz") return task.f * task.seconds;
  return task.art === "leds"
    ? ["immer", "immer"]
    : task.curves.map((c) => c.kind !== "konstant" && c.kind !== "fallend");
}
/**
 * More answers of frequenz without the page: the time of one cycle read off the axis, the largest and the smallest number
 * offered. Each is wrong on most tasks; the tests check each.
 */
export const naiveFrequenz: ((task: FrequenzTask) => number)[] = [
  (t) => 1 / t.f,
  (t) => Math.max(...t.options),
  (t) => Math.min(...t.options),
];
/** A second naive rule for kurven: "every curve that changes is alternating", the falling one included. */
export const naivVeraenderlich = (task: KurvenTask): boolean[] => task.curves.map((c) => c.kind !== "konstant");

const negative = (c: Curve) => (c.kind === "konstant" || c.kind === "fallend") && c.sign === -1;

/** The mistake an answer shows, or null when it is right. */
export function diagnose(
  task: Task,
  answer: Answer,
):
  | "bothOn"
  | "directBlinks"
  | "alternatingSteady"
  | "swapped"
  | "mixed"
  | "wavy"
  | "changing"
  | "negative"
  | "curves"
  | "cycles"
  | "period"
  | "frequency"
  | null {
  if (check(task, answer)) return null;
  if (task.art === "frequenz") {
    if (typeof answer === "number" && same(answer, task.f * task.seconds, 3)) return "cycles";
    if (typeof answer === "number" && same(answer, 1 / task.f, 3)) return "period";
    return "frequency";
  }
  const a = Array.isArray(answer) ? (answer as unknown[]) : [];
  if (task.art === "leds") {
    if (a.every((x) => x === "immer")) return "bothOn";
    if (!task.alternating && a.includes("wechselnd")) return "directBlinks";
    if (task.alternating) return "alternatingSteady";
    if (a[0] === task.does[1] && a[1] === task.does[0]) return "swapped";
    return "mixed";
  }
  if (sameList(a, naiv(task) as unknown[])) return "wavy";
  if (sameList(a, naivVeraenderlich(task))) return "changing";
  if (task.curves.some((c, i) => negative(c) && a[i] === true)) return "negative";
  return "curves";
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
    bothOn: t["whyBothOn"],
    directBlinks: t["whyDirectBlinks"],
    alternatingSteady: t["whyAlternatingSteady"],
    swapped: t["whySwapped"],
    mixed: t["whyMixed"],
    wavy: t["whyWavy"],
    changing: t["whyChanging"],
    negative: t["whyNegative"],
    curves: t["whyCurves"],
    cycles: t["whyCycles"],
    period: t["whyPeriod"],
    frequency: t["whyFrequency"],
  }[why];
}

const WORDS: Record<
  string,
  {
    down: string;
    up: string;
    top: string;
    bottom: string;
    led: string;
    direct: string;
    alternating: string;
    does: Record<Does, string>;
    curve: string;
    kind: Record<Wave, string>;
    yes: string;
    no: string;
    ledsTask: string;
    ledsSolution: string;
    kurvenTask: string;
    kurvenSolution: string;
    none: string;
    frequenzTask: string;
    frequenzSolution: string;
    shape: Record<"sinus" | "rechteck", string>;
  }
> = {
  de: {
    down: "nach unten",
    up: "nach oben",
    top: "oben",
    bottom: "unten",
    led: "LED",
    direct: "Die Quelle ist eine Batterie, ihre lange dünne Platte liegt {pos}.",
    alternating: "Die Quelle ist eine Wechselspannungsquelle mit {f} Hz.",
    does: { immer: "leuchtet ständig", wechselnd: "leuchtet nur zeitweise", dunkel: "bleibt dunkel" },
    curve: "Kurve",
    kind: {
      konstant: "eine waagerechte Linie {where} der Nulllinie",
      fallend: "eine langsam sinkende Linie {where} der Nulllinie",
      pulsierend: "eine Welle, die immer über der Nulllinie bleibt",
      sinus: "eine Welle, die über und unter die Nulllinie geht",
      rechteck: "ein Rechteck, das über und unter die Nulllinie springt",
    },
    yes: "Wechselspannung",
    no: "Gleichspannung",
    ledsTask:
      "{source} Zwei LEDs liegen nebeneinander zwischen der oberen und der unteren Leitung. Das Dreieck von LED 1 zeigt {d1}, das von LED 2 {d2}.",
    ledsSolution: "LED 1 {a}, LED 2 {b}. {why}",
    kurvenTask: "Vier Spannungskurven über der Zeit: {curves}.",
    kurvenSolution: "Wechselspannung zeigen die Kurven, die die Nulllinie kreuzen: {list}.",
    none: "keine",
    frequenzTask:
      "Die Kurve ist {shape}. Die Zeitachse reicht von 0 bis {T} s; in dieser Zeit macht die Spannung {n} ganze Schwingungen (je ein Berg und ein Tal). Zur Wahl: {options}.",
    frequenzSolution: "{n} Schwingungen in {T} s: {n} : {T} = {f}. Die Frequenz ist {f} Hz.",
    shape: { sinus: "eine Welle", rechteck: "ein Rechteck, das hin und her springt" },
  },
  en: {
    down: "down",
    up: "up",
    top: "at the top",
    bottom: "at the bottom",
    led: "LED",
    direct: "The source is a battery, its longer thin line is {pos}.",
    alternating: "The source is an alternating voltage source of {f} Hz.",
    does: { immer: "lights all the time", wechselnd: "lights only part of the time", dunkel: "stays dark" },
    curve: "Curve",
    kind: {
      konstant: "a horizontal line {where} the zero line",
      fallend: "a slowly sinking line {where} the zero line",
      pulsierend: "a wave that always stays above the zero line",
      sinus: "a wave that goes above and below the zero line",
      rechteck: "a rectangle that jumps above and below the zero line",
    },
    yes: "alternating voltage",
    no: "direct voltage",
    ledsTask:
      "{source} Two LEDs sit side by side between the top and the bottom wire. The triangle of LED 1 points {d1}, that of LED 2 {d2}.",
    ledsSolution: "LED 1 {a}, LED 2 {b}. {why}",
    kurvenTask: "Four curves of a voltage over time: {curves}.",
    kurvenSolution: "The curves that cross the zero line show an alternating voltage: {list}.",
    none: "none",
    frequenzTask:
      "The curve is {shape}. The time axis runs from 0 to {T} s; in that time the voltage makes {n} whole cycles (a crest and a trough each). To choose from: {options}.",
    frequenzSolution: "{n} cycles in {T} s: {n} : {T} = {f}. The frequency is {f} Hz.",
    shape: { sinus: "a wave", rechteck: "a rectangle that jumps up and down" },
  },
};
const words = (lang: string) => WORDS[lang] ?? WORDS["de"]!;

/** The task as the learner sees it, and its solution, in the language lang. */
export function describe(task: Task, props: DescribeProps, lang: string) {
  const w = words(lang);
  const head = props.texts["task"]!;
  if (task.art === "frequenz") {
    const sep = props.texts["decimal"]!;
    const values = {
      shape: w.shape[task.kind],
      T: String(task.seconds),
      n: fmt(task.f * task.seconds, 2, sep),
      f: fmt(task.f, 2, sep),
      options: task.options.map((o) => `${fmt(o, 3, sep)} Hz`).join(", "),
    };
    return { task: `${head}\n\n${fill(w.frequenzTask, values)}`, solution: fill(w.frequenzSolution, values) };
  }
  if (task.art === "leds") {
    const source = task.alternating
      ? fill(w.alternating, { f: String(task.f).replace(".", props.texts["decimal"]!) })
      : fill(w.direct, { pos: task.sign === 1 ? w.top : w.bottom });
    const text = fill(w.ledsTask, {
      source,
      d1: task.triangles[0] === 1 ? w.down : w.up,
      d2: task.triangles[1] === 1 ? w.down : w.up,
    });
    const key = !task.alternating
      ? "solutionDirect"
      : task.triangles[0] === task.triangles[1]
        ? "solutionAlternatingSame"
        : "solutionAlternating";
    const why = props.texts[key] ?? "";
    return {
      task: `${head}\n\n${text}`,
      solution: fill(w.ledsSolution, { a: w.does[task.does[0]], b: w.does[task.does[1]], why }),
    };
  }
  const where = (c: Curve) => (c.sign === 1 ? (lang === "en" ? "above" : "über") : lang === "en" ? "below" : "unter");
  const curves = task.curves
    .map((c, i) => `${w.curve} ${i + 1}: ${fill(w.kind[c.kind], { where: where(c) })}`)
    .join("; ");
  const list = task.alternating.flatMap((a, i) => (a ? [`${w.curve} ${i + 1}`] : [])).join(", ");
  return { task: `${head}\n\n${fill(w.kurvenTask, { curves })}`, solution: fill(w.kurvenSolution, { list }) };
}

/** The task as a learner reads it: the prop task. */
export function template(props: DescribeProps, _lang: string): string {
  return props.texts["task"]!;
}

/** What sets a task; the same names every time. */
export function params(task: Task, _props: DescribeProps, lang: string): Record<string, number | string> {
  const w = words(lang);
  if (task.art === "leds") {
    return {
      Quelle: task.alternating
        ? `${w.alternating.replace("{f}", String(task.f))}`
        : w.direct.replace("{pos}", task.sign === 1 ? w.top : w.bottom),
      LED1: task.triangles[0] === 1 ? w.down : w.up,
      LED2: task.triangles[1] === 1 ? w.down : w.up,
    };
  }
  if (task.art === "frequenz")
    return { Kurve: w.shape[task.kind], Zeit: task.seconds, Schwingungen: task.f * task.seconds };
  const name = (c: Curve) => w.kind[c.kind].replace("{where}", c.sign === 1 ? "+" : "-");
  return {
    Kurve1: name(task.curves[0]!),
    Kurve2: name(task.curves[1]!),
    Kurve3: name(task.curves[2]!),
    Kurve4: name(task.curves[3]!),
  };
}

/**
 * The answer each typical mistake of about.mistakes gives, in order: both LEDs light all the time; every curve that is
 * wavy counted as alternating; every curve that changes counted as alternating (many answers otherwise: none).
 */
export function mistakes(task: Task, _props?: DescribeProps): (Answer | undefined)[] {
  if (task.art === "leds")
    return [
      check(task, ["immer", "immer"]) ? undefined : ["immer", "immer"],
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
    ];
  if (task.art === "frequenz") {
    const period = 1 / task.f;
    return [
      undefined,
      undefined,
      undefined,
      undefined,
      task.f * task.seconds,
      same(period, task.f, 3) ? undefined : period,
    ];
  }
  return [undefined, naiv(task) as boolean[], naivVeraenderlich(task), undefined, undefined, undefined];
}

/** An answer as the learner gives it. */
export function show(answer: Answer, task: Task, props: DescribeProps, lang: string): string {
  const w = words(lang);
  if (task.art === "frequenz") return `${fmt(answer as number, 3, props.texts["decimal"]!)} Hz`;
  if (task.art === "leds") return (answer as Does[]).map((d, i) => `${w.led} ${i + 1} ${w.does[d]}`).join(", ");
  const list = (answer as boolean[]).flatMap((a, i) => (a ? [`${w.curve} ${i + 1}`] : []));
  return list.length > 0 ? list.join(", ") : w.none;
}

export const about = {
  task: {
    de: "Drei Arten von Aufgaben zu Gleich- und Wechselstrom. Bei „leds“ sieht das Kind eine Quelle und zwei LEDs, deren Dreiecke gleich oder entgegengesetzt zeigen, und sagt für jede LED, ob sie ständig leuchtet, nur zeitweise leuchtet oder dunkel bleibt. Bei „kurven“ sieht es vier Kurven der Spannung über der Zeit und wählt die mit Wechselspannung. Bei „frequenz“ sieht es eine Kurve einer Wechselspannung über 2 oder 4 Sekunden und wählt ihre Frequenz.",
    en: "Three kinds of exercises on direct and alternating current. In “leds” the child sees a source and two LEDs whose triangles point the same way or opposite ways, and says for each LED whether it lights all the time, lights only part of the time or stays dark. In “kurven” it sees four curves of voltage over time and chooses those with alternating voltage. In “frequenz” it sees one curve of an alternating voltage over 2 or 4 seconds and chooses its frequency.",
  },
  answer: {
    de: "leds: je LED eine von drei Möglichkeiten („leuchtet ständig“, „leuchtet nur zeitweise“, „bleibt dunkel“). kurven: je Kurve ein Knopf, der sie als Wechselspannung markiert. frequenz: eine von vier Frequenzen. Dann „Prüfen“ unter der Zeichnung.",
    en: "leds: one of three choices per LED (“lights all the time”, “lights only part of the time”, “stays dark”). kurven: one button per curve that marks it as alternating voltage. frequenz: one of four frequencies. Then “Check” below the drawing.",
  },
  correct: {
    de: "leds: Bei Gleichspannung bleibt die Stromrichtung gleich, nur die LED, deren Dreieck so zeigt, leuchtet immer. Bei Wechselspannung wechselt die Richtung, beide LEDs leuchten abwechselnd und nur zeitweise. kurven: Wechselspannung zeigen die Kurven, die über und unter die Nulllinie gehen. frequenz: ganze Schwingungen (ein Berg und ein Tal) zählen und durch die Zeit in Sekunden teilen.",
    en: "leds: With direct voltage the current direction stays the same, only the LED whose triangle points that way lights all the time. With alternating voltage the direction changes, both LEDs light in turn and only part of the time. kurven: Alternating voltage is shown by the curves that go above and below the zero line. frequenz: count the whole cycles (a crest and a trough) and divide by the time in seconds.",
  },
  mistakes: [
    {
      de: "leds: Beide LEDs leuchten immer, als gäbe es nur eine Lampe am Strom. Eine LED lässt den Strom nur in einer Richtung durch.",
      en: "leds: Both LEDs light all the time, as if it were a lamp on the current. An LED passes current in one direction only.",
    },
    {
      de: "kurven: Jede Welle als Wechselspannung gezählt. Eine Welle, die über der Nulllinie bleibt, ändert die Richtung nie.",
      en: "kurven: Counted every wave as alternating voltage. A wave that stays above the zero line never changes direction.",
    },
    {
      de: "kurven: Jede Kurve, die sich ändert, als Wechselspannung gezählt. Eine Spannung, die langsam sinkt, behält ihre Richtung.",
      en: "kurven: Counted every curve that changes as alternating voltage. A voltage that sinks slowly keeps its direction.",
    },
    {
      de: "kurven: Eine Kurve unter der Nulllinie als Wechselspannung gezählt. Sie hat nur die andere Richtung und wechselt sie nicht.",
      en: "kurven: Counted a curve below the zero line as alternating voltage. It only has the other direction and does not change it.",
    },
    {
      de: "frequenz: Die Schwingungen der ganzen Zeit gezählt und nicht durch die Zeit geteilt. Die Frequenz sagt, wie viele es in einer Sekunde sind.",
      en: "frequenz: Counted the cycles of the whole time and did not divide by the time. The frequency says how many there are in one second.",
    },
    {
      de: "frequenz: Die Dauer einer Schwingung in Sekunden als Frequenz genommen. Die Frequenz zählt Schwingungen je Sekunde.",
      en: "frequenz: Took the time of one cycle in seconds as the frequency. The frequency counts cycles per second.",
    },
  ],
};
