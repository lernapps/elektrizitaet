import { describe, expect, it } from "vite-plus/test";
import {
  DOES,
  about,
  check,
  describe as describeTask,
  diagnose,
  doesLed,
  generate,
  mistakes,
  naiv,
  naivVeraenderlich,
  params,
  reason,
  show,
  solution,
  template,
  wrong,
  type Answer,
  type Art,
  type Does,
  type KurvenTask,
  type LedsTask,
} from "./WechselAufgabe.ts";

const SEEDS = Array.from({ length: 200 }, (_, i) => i + 1);
const ARTS: Art[] = ["leds", "kurven"];
const share = (art: Art, answer: (t: LedsTask | KurvenTask) => Answer) =>
  SEEDS.filter((seed) => {
    const task = generate(seed, { art });
    return check(task, answer(task));
  }).length / SEEDS.length;

describe("doesLed", () => {
  it("lets a direct voltage light the LED whose triangle points the current's way and keeps the other dark", () => {
    expect(doesLed(false, 1, 1)).toBe("immer");
    expect(doesLed(false, 1, -1)).toBe("dunkel");
    expect(doesLed(false, -1, -1)).toBe("immer");
    expect(doesLed(false, -1, 1)).toBe("dunkel");
  });
  it("lets an alternating voltage make both LEDs blink", () => {
    for (const sign of [1, -1] as const)
      for (const t of [1, -1] as const) expect(doesLed(true, sign, t)).toBe("wechselnd");
  });
});

describe("generate", () => {
  it("is the same for the same seed and has a solution that passes and a wrong answer that fails", () => {
    for (const art of ARTS) {
      expect(generate(5, { art })).toEqual(generate(5, { art }));
      for (const seed of SEEDS) {
        const task = generate(seed, { art });
        expect(check(task, solution(task)), `${art} ${seed}`).toBe(true);
        expect(check(task, wrong(task)), `${art} ${seed}`).toBe(false);
      }
    }
  });
  it("gives the two LEDs opposite triangles; a direct source lights one of them, an alternating source both blink", () => {
    for (const seed of SEEDS) {
      const task = generate(seed, { art: "leds" }) as LedsTask;
      expect(task.triangles[0]).toBe(-task.triangles[1]);
      if (task.alternating) expect(task.does).toEqual(["wechselnd", "wechselnd"]);
      else expect([...task.does].sort()).toEqual(["dunkel", "immer"]);
    }
    const alternating = SEEDS.filter((s) => (generate(s, { art: "leds" }) as LedsTask).alternating).length;
    expect(alternating / SEEDS.length).toBeGreaterThan(0.2);
    expect(alternating / SEEDS.length).toBeLessThan(0.5);
  });
  it("always includes a wave that stays above the zero line and one or two that cross it", () => {
    for (const seed of SEEDS) {
      const task = generate(seed, { art: "kurven" }) as KurvenTask;
      expect(task.curves).toHaveLength(4);
      expect(task.curves.some((c) => c.kind === "pulsierend")).toBe(true);
      const n = task.alternating.filter(Boolean).length;
      expect(n === 1 || n === 2).toBe(true);
      task.curves.forEach((c, i) => expect(task.alternating[i]).toBe(c.kind === "sinus" || c.kind === "rechteck"));
    }
  });
});

describe("naive solvers", () => {
  it("are wrong on all seeds: 'lamps on a source light', 'wavy is alternating', 'changing is alternating'", () => {
    for (const art of ARTS) expect(share(art, naiv)).toBeLessThan(0.3);
    expect(share("kurven", (t) => naivVeraenderlich(t as KurvenTask))).toBeLessThan(0.3);
  });
  it("cannot be beaten by one fixed answer", () => {
    for (const a of DOES) for (const b of DOES) expect(share("leds", () => [a, b])).toBeLessThan(0.45);
    for (let mask = 0; mask < 16; mask++) {
      const pattern = [0, 1, 2, 3].map((i) => (mask & (1 << i)) !== 0);
      expect(share("kurven", () => pattern)).toBeLessThan(0.3);
    }
  });
});

const texts = {
  task: "Aufgabe.",
  decimal: ",",
  whyBothOn: "both",
  whyDirectBlinks: "direct",
  whyAlternatingSteady: "alternating",
  whySwapped: "swapped",
  whyMixed: "mixed",
  whyWavy: "wavy",
  whyChanging: "changing",
  whyNegative: "negative",
  whyCurves: "curves",
  solutionDirect: "Die Richtung bleibt.",
  solutionAlternating: "Die Richtung wechselt.",
};
const props = (art: Art) => ({ art, texts });

describe("reason", () => {
  it("names the kind of mistake", () => {
    const direct = SEEDS.map((s) => generate(s, { art: "leds" }) as LedsTask).find((t) => !t.alternating)!;
    const alternating = SEEDS.map((s) => generate(s, { art: "leds" }) as LedsTask).find((t) => t.alternating)!;
    expect(reason(direct, ["immer", "immer"], props("leds"))).toBe("both");
    expect(reason(direct, ["wechselnd", "wechselnd"], props("leds"))).toBe("direct");
    expect(reason(direct, [direct.does[1], direct.does[0]], props("leds"))).toBe("swapped");
    expect(reason(alternating, ["immer", "dunkel"], props("leds"))).toBe("alternating");
    expect(reason(direct, solution(direct), props("leds"))).toBeUndefined();
    const kurven = generate(4, { art: "kurven" }) as KurvenTask;
    expect(reason(kurven, naiv(kurven), props("kurven"))).toBe("wavy");
    expect(diagnose(kurven, [true, true, true, true])).not.toBeNull();
  });
  it("never says what the right answer is", () => {
    for (const seed of SEEDS) {
      const task = generate(seed, { art: "kurven" }) as KurvenTask;
      const r = reason(task, wrong(task), props("kurven"));
      expect(r).toBeDefined();
      expect(r).not.toMatch(/Kurve \d/);
    }
  });
});

describe("tutor table", () => {
  it("gives the same names for every task, and each mistake's answer fails", () => {
    for (const art of ARTS) {
      const names = Object.keys(params(generate(1, { art }), props(art), "de"));
      for (const seed of SEEDS) {
        const task = generate(seed, { art });
        expect(Object.keys(params(task, props(art), "en"))).toEqual(names);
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
      for (const art of ARTS)
        for (const seed of [1, 2, 3, 4, 5, 6]) {
          const text = describeTask(generate(seed, { art }), props(art), lang);
          expect(text.task.length).toBeGreaterThan(40);
          expect(text.solution.length).toBeGreaterThan(15);
        }
  });
  it("offers the three things a LED can do", () => {
    expect(DOES).toEqual(["immer", "wechselnd", "dunkel"] satisfies Does[]);
  });
});
