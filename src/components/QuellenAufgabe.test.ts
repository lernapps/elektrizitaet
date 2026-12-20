import { describe, expect, it } from "vite-plus/test";
import {
  about,
  check,
  demo,
  describe as describeTask,
  diagnose,
  generate,
  mistakes,
  naiv,
  params,
  reason,
  show,
  solution,
  template,
  wrong,
  type Art,
  type Answer,
  type KetteTask,
  type LedTask,
} from "./QuellenAufgabe.ts";
import { chainVolts } from "./Strom.ts";

const SEEDS = Array.from({ length: 200 }, (_, i) => i + 1);
const ARTS: Art[] = ["led", "kette"];

describe("generate", () => {
  it("is the same for the same seed and differs between seeds", () => {
    for (const art of ARTS) {
      expect(generate(7, { art })).toEqual(generate(7, { art }));
      expect(new Set(SEEDS.map((s) => JSON.stringify(generate(s, { art })))).size).toBeGreaterThan(20);
    }
  });
  it("has a solution, and its wrong answer fails, for 200 seeds", () => {
    for (const art of ARTS)
      for (const seed of SEEDS) {
        const task = generate(seed, { art });
        expect(check(task, solution(task)), `${art} ${seed}`).toBe(true);
        expect(check(task, wrong(task)), `${art} ${seed}`).toBe(false);
      }
  });
  it("lets one to three of four LEDs light, never all and never none", () => {
    for (const seed of SEEDS) {
      const task = generate(seed, { art: "led" }) as LedTask;
      const count = task.lit.filter(Boolean).length;
      expect(count).toBeGreaterThanOrEqual(1);
      expect(count).toBeLessThanOrEqual(3);
    }
  });
  it("turns at least one cell around, so that adding all voltages is wrong", () => {
    for (const seed of SEEDS) {
      const task = generate(seed, { art: "kette" }) as KetteTask;
      expect(new Set(task.cells.map((c) => c.plus)).size).toBe(2);
      expect(Math.abs(chainVolts(task.cells))).toBeCloseTo(task.result, 9);
      expect(new Set(task.options).size).toBe(4);
      expect(task.options).toContain(task.result);
    }
  });
});

describe("naive solver", () => {
  it("is wrong on most seeds: the rule 'a LED lights when current flows' and 'voltages add' need the page", () => {
    for (const art of ARTS) {
      const wrongOnes = SEEDS.filter((seed) => {
        const task = generate(seed, { art });
        return !check(task, naiv(task));
      });
      expect(wrongOnes.length / SEEDS.length, art).toBeGreaterThanOrEqual(0.7);
    }
  });
  it("cannot be beaten by one fixed answer: a pattern of LEDs, or the same place among the options", () => {
    const share = (answers: (task: LedTask | KetteTask) => Answer, art: Art) =>
      SEEDS.filter((seed) => {
        const task = generate(seed, { art });
        return check(task, answers(task));
      }).length / SEEDS.length;
    for (let mask = 1; mask < 15; mask++) {
      const pattern = [0, 1, 2, 3].map((i) => (mask & (1 << i)) !== 0);
      expect(share(() => pattern, "led")).toBeLessThan(0.3);
    }
    for (const place of [0, 1, 2, 3])
      expect(share((t) => (t as KetteTask).options[place]!, "kette")).toBeLessThan(0.45);
  });
  it("is also beaten by the opposite rule, the current thought from minus to plus", () => {
    for (const seed of SEEDS) {
      const task = generate(seed, { art: "led" }) as LedTask;
      expect(
        check(
          task,
          task.lit.map((l) => !l),
        ),
      ).toBe(false);
    }
  });
});

const texts = {
  task: "Aufgabe.",
  decimal: ",",
  whyAll: "Eine LED lässt den Strom nur in eine Richtung durch.",
  whyReversed: "Du hast die Stromrichtung vertauscht.",
  whySingle: "Prüfe jede LED einzeln.",
  whySum: "Du hast alle Spannungen addiert.",
  whyOrientation: "Prüfe bei jeder Zelle die Lage.",
};
const props = (art: Art) => ({ art, texts });

describe("reason", () => {
  it("names the mistake and never the result", () => {
    const led = generate(3, { art: "led" }) as LedTask;
    expect(reason(led, [true, true, true, true], props("led"))).toBe(texts.whyAll);
    expect(
      reason(
        led,
        led.lit.map((l) => !l),
        props("led"),
      ),
    ).toBe(texts.whyReversed);
    expect(reason(led, solution(led), props("led"))).toBeUndefined();
    const kette = generate(3, { art: "kette" }) as KetteTask;
    expect(reason(kette, wrong(kette), props("kette"))).toBe(texts.whySum);
    expect(
      diagnose(
        kette,
        kette.options.find((o) => o !== kette.result && o !== wrong(kette))!,
      ),
    ).toBe("orientation");
    for (const seed of SEEDS) {
      const task = generate(seed, { art: "kette" }) as KetteTask;
      for (const o of task.options) {
        const r = reason(task, o, props("kette"));
        if (r !== undefined) expect(r).not.toContain(String(task.result).replace(".", ","));
      }
    }
  });
});

describe("tutor table", () => {
  it("gives the same names for every task, and each mistake's answer fails", () => {
    for (const art of ARTS) {
      const names = Object.keys(params(generate(1, { art }), props(art), "de"));
      for (const seed of SEEDS) {
        const task = generate(seed, { art });
        expect(Object.keys(params(task, props(art), "de"))).toEqual(names);
        const list = mistakes(task);
        expect(list).toHaveLength(about.mistakes.length);
        for (const m of list) if (m !== undefined) expect(check(task, m)).toBe(false);
        expect(show(solution(task), task, props(art), "de")).not.toBe("");
      }
      expect(template(props(art), "de")).toBe("Aufgabe.");
    }
  });
});

describe("describe", () => {
  it("states the task and its solution in both languages", () => {
    for (const lang of ["de", "en"])
      for (const art of ARTS) {
        const text = describeTask(generate(2, { art }), props(art), lang);
        expect(text.task.length).toBeGreaterThan(40);
        expect(text.solution.length).toBeGreaterThan(20);
      }
  });
});

describe("demo", () => {
  it("runs the current out of the plus pole through the lit LEDs only, the way the technical current runs", () => {
    for (const seed of SEEDS) {
      const task = generate(seed, { art: "led" }) as LedTask;
      const pieces = demo(task);
      expect(pieces).toHaveLength(2 + task.lit.filter(Boolean).length);
      const top = pieces[0]!;
      // plus at the top: the top rail starts at the source (x = 50), otherwise it ends there
      expect(top.points[task.plus === 1 ? 0 : top.points.length - 1]![0]).toBe(50);
      for (const branch of pieces.slice(2)) expect(branch.points[0]![1]).toBe(task.plus === 1 ? 40 : 240);
    }
  });
});

describe("describe: the sum in the solution", () => {
  it("adds the cells in the position of the result and takes the others off, so that it gives the result", () => {
    for (const seed of SEEDS) {
      const task = generate(seed, { art: "kette" }) as KetteTask;
      const text = describeTask(task, props("kette"), "de").solution;
      const calc = text.slice(text.indexOf(":") + 2, text.indexOf(" = "));
      const value = calc
        .replaceAll("−", "-")
        .replaceAll(",", ".")
        .split(/ (?=[+-] )/)
        .map((part) => Number(part.replace(/^\+ /, "").replace(/^- /, "-")))
        .reduce((a, b) => a + b, 0);
      expect(value, `${seed}: ${text}`).toBeCloseTo(task.result, 9);
    }
  });
});
