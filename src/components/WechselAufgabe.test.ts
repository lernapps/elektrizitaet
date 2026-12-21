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
  naiveFrequenz,
  params,
  reason,
  show,
  solution,
  template,
  wrong,
  type Answer,
  type Art,
  type Does,
  type FrequenzTask,
  type KurvenTask,
  type LedsTask,
  type Task,
} from "./WechselAufgabe.ts";

const SEEDS = Array.from({ length: 200 }, (_, i) => i + 1);
const ARTS: Art[] = ["leds", "kurven", "frequenz"];
const share = (art: Art, answer: (t: Task) => Answer) =>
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
  it("lights the LEDs whose triangle points the current's way; an alternating source makes both blink", () => {
    for (const seed of SEEDS) {
      const task = generate(seed, { art: "leds" }) as LedsTask;
      if (task.alternating) expect(task.does).toEqual(["wechselnd", "wechselnd"]);
      else task.triangles.forEach((t, i) => expect(task.does[i]).toBe(t === task.sign ? "immer" : "dunkel"));
    }
  });
  it("has five answers that are each right on about a fifth of the 67 task numbers", () => {
    const TASKS = Array.from({ length: 67 }, (_, i) => i + 1);
    const count = new Map<string, number>();
    for (const seed of TASKS) {
      const key = (generate(seed, { art: "leds" }) as LedsTask).does.join();
      count.set(key, (count.get(key) ?? 0) + 1);
    }
    expect(count.size).toBe(5);
    for (const n of count.values()) expect(n / TASKS.length).toBeLessThanOrEqual(0.3);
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
    for (const art of ["leds", "kurven"] as const) expect(share(art, naiv)).toBeLessThan(0.3);
    expect(share("kurven", (t) => naivVeraenderlich(t as KurvenTask))).toBeLessThan(0.3);
  });
  it("cannot be beaten by one fixed answer", () => {
    for (const a of DOES) for (const b of DOES) expect(share("leds", () => [a, b])).toBeLessThanOrEqual(0.3);
    for (let mask = 0; mask < 16; mask++) {
      const pattern = [0, 1, 2, 3].map((i) => (mask & (1 << i)) !== 0);
      expect(share("kurven", () => pattern)).toBeLessThan(0.3);
    }
  });
});

describe("frequenz over the 67 task numbers", () => {
  const TASKS = Array.from({ length: 67 }, (_, i) => i + 1);
  const hits = (answer: (t: FrequenzTask) => number) =>
    TASKS.filter((seed) => {
      const task = generate(seed, { art: "frequenz" }) as FrequenzTask;
      return check(task, answer(task));
    }).length / TASKS.length;
  it("each answer without the page is wrong on at least 70 % of the tasks", () => {
    expect(hits((t) => naiv(t) as number)).toBeLessThanOrEqual(0.3);
    naiveFrequenz.forEach((solver, i) => expect(hits(solver), String(i)).toBeLessThanOrEqual(0.3));
  });
  it("no fixed frequency and no fixed place among the options is right on more than 30 %", () => {
    for (const f of [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2])
      expect(
        hits(() => f),
        String(f),
      ).toBeLessThanOrEqual(0.3);
    for (const place of [0, 1, 2, 3])
      expect(
        hits((t) => t.options[place]!),
        String(place),
      ).toBeLessThanOrEqual(0.3);
  });
  it("offers four different frequencies, the right one among them, and a whole number of cycles", () => {
    for (const seed of TASKS) {
      const task = generate(seed, { art: "frequenz" }) as FrequenzTask;
      expect(new Set(task.options).size).toBe(4);
      expect(task.options).toContain(task.f);
      expect(Number.isInteger(task.f * task.seconds)).toBe(true);
      expect(Math.min(...task.options)).toBeLessThan(task.f);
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
  whyCycles: "cycles",
  whyPeriod: "period",
  whyFrequency: "frequency",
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
  it("frequenz: names the mistake, never the frequency", () => {
    for (const seed of SEEDS) {
      const task = generate(seed, { art: "frequenz" }) as FrequenzTask;
      expect(reason(task, task.f * task.seconds, props("frequenz"))).toBe("cycles");
      if (task.f !== 1 && 1 / task.f !== task.f * task.seconds)
        expect(reason(task, 1 / task.f, props("frequenz"))).toBe("period");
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
