// Logic of the exercises on the page "Gleich- und Wechselstrom". Two kinds, chosen by the prop art:
//  - leds: a source drives two LEDs side by side with opposite triangles. For each LED: does it light all the time, does it
//    blink with the source, or does it stay dark? A direct voltage keeps its direction: one LED lights, the other stays dark.
//    An alternating voltage changes it: both LEDs blink, in turn.
//  - kurven: four curves of a voltage over the time. Which show an alternating voltage? Those that cross the zero line:
//    their current changes direction. A curve that only wobbles above the zero line, or sinks slowly, keeps its direction.
// WechselAufgabe.vue is the input of the task; the explainer checks an answer with check and gives the message of reason,
// which names the mistake and the way, never the result. describe states a task and its solution, about what the exercise
// is; template, params, mistakes and show give a tutor the task once and each number's inputs.
import { fill, pick, random } from "./Fluss.ts";
import { type Dir, type Wave, alternates, anyDir, ledLit } from "./Strom.ts";

export type Art = "leds" | "kurven";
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
export type Task = LedsTask | KurvenTask;
/** leds: what each LED does; kurven: for each curve whether it is alternating. */
export type Answer = Does[] | boolean[];

interface Props {
  art: Art;
}

/** What a LED does with a source: a direct voltage lights the LED whose triangle points the way of the current. */
export function doesLed(alternating: boolean, sign: Dir, triangle: Dir): Does {
  if (alternating) return "wechselnd";
  return ledLit(sign, triangle) ? "immer" : "dunkel";
}

function generateLeds(rand: () => number): LedsTask {
  // a third of the tasks have an alternating source
  const alternating = rand() < 1 / 3;
  const sign = anyDir(rand);
  const first = anyDir(rand);
  const triangles: [Dir, Dir] = [first, first === 1 ? -1 : 1];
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

/** The task of a seed. */
export function generate(seed: number, props: Props): Task {
  const rand = random(seed);
  return props.art === "leds" ? generateLeds(rand) : generateKurven(rand);
}

const sameList = <T>(a: readonly T[], b: readonly T[]) => a.length === b.length && a.every((x, i) => x === b[i]);

export function check(task: Task, answer: Answer): boolean {
  return (
    Array.isArray(answer) &&
    sameList(answer as unknown[], (task.art === "leds" ? task.does : task.alternating) as unknown[])
  );
}
export const solution = (task: Task): Answer => (task.art === "leds" ? task.does : task.alternating);
/** A wrong answer: every LED lights all the time; every curve is not alternating. */
export const wrong = (task: Task): Answer =>
  task.art === "leds" ? ["immer", "immer"] : task.alternating.map((a) => !a);

/**
 * What a learner who has not met the page answers. leds: a lamp lights when a source is connected, so both LEDs light all
 * the time. kurven: "wavy means alternating": every curve that is not a straight line.
 */
export const naiv = (task: Task): Answer =>
  task.art === "leds" ? ["immer", "immer"] : task.curves.map((c) => c.kind !== "konstant" && c.kind !== "fallend");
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
  | null {
  if (check(task, answer)) return null;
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
  },
  en: {
    down: "down",
    up: "up",
    top: "at the top",
    bottom: "at the bottom",
    led: "LED",
    direct: "The source is a battery, its long thin plate is {pos}.",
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
  },
};
const words = (lang: string) => WORDS[lang] ?? WORDS["de"]!;

/** The task as the learner sees it, and its solution, in the language lang. */
export function describe(task: Task, props: DescribeProps, lang: string) {
  const w = words(lang);
  const head = props.texts["task"]!;
  if (task.art === "leds") {
    const source = task.alternating
      ? fill(w.alternating, { f: String(task.f).replace(".", props.texts["decimal"]!) })
      : fill(w.direct, { pos: task.sign === 1 ? w.top : w.bottom });
    const text = fill(w.ledsTask, {
      source,
      d1: task.triangles[0] === 1 ? w.down : w.up,
      d2: task.triangles[1] === 1 ? w.down : w.up,
    });
    const why = props.texts[task.alternating ? "solutionAlternating" : "solutionDirect"] ?? "";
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
  if (task.art === "leds") return [["immer", "immer"], undefined, undefined, undefined];
  return [undefined, naiv(task) as boolean[], naivVeraenderlich(task), undefined];
}

/** An answer as the learner gives it. */
export function show(answer: Answer, task: Task, _props: DescribeProps, lang: string): string {
  const w = words(lang);
  if (task.art === "leds") return (answer as Does[]).map((d, i) => `${w.led} ${i + 1} ${w.does[d]}`).join(", ");
  const list = (answer as boolean[]).flatMap((a, i) => (a ? [`${w.curve} ${i + 1}`] : []));
  return list.length > 0 ? list.join(", ") : w.none;
}

export const about = {
  task: {
    de: "Zwei Arten von Aufgaben zu Gleich- und Wechselstrom. Bei „leds“ sieht das Kind eine Quelle und zwei LEDs mit gegensinnigen Dreiecken und sagt für jede LED, ob sie ständig leuchtet, nur zeitweise leuchtet oder dunkel bleibt. Bei „kurven“ sieht es vier Kurven der Spannung über der Zeit und wählt die mit Wechselspannung.",
    en: "Two kinds of exercises on direct and alternating current. In “leds” the child sees a source and two LEDs with opposite triangles and says for each LED whether it lights all the time, lights only part of the time or stays dark. In “kurven” it sees four curves of voltage over time and chooses those with alternating voltage.",
  },
  answer: {
    de: "leds: je LED eine von drei Möglichkeiten („leuchtet ständig“, „leuchtet nur zeitweise“, „bleibt dunkel“). kurven: je Kurve ein Knopf, der sie als Wechselspannung markiert. Dann „Prüfen“ unter der Zeichnung.",
    en: "leds: one of three choices per LED (“lights all the time”, “lights only part of the time”, “stays dark”). kurven: one button per curve that marks it as alternating voltage. Then “Check” below the drawing.",
  },
  correct: {
    de: "leds: Bei Gleichspannung bleibt die Stromrichtung gleich, nur die LED, deren Dreieck so zeigt, leuchtet immer. Bei Wechselspannung wechselt die Richtung, beide LEDs leuchten abwechselnd und nur zeitweise. kurven: Wechselspannung zeigen die Kurven, die über und unter die Nulllinie gehen.",
    en: "leds: With direct voltage the current direction stays the same, only the LED whose triangle points that way lights all the time. With alternating voltage the direction changes, both LEDs light in turn and only part of the time. kurven: Alternating voltage is shown by the curves that go above and below the zero line.",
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
  ],
};
