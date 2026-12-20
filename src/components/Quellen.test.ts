import { describe, expect, it } from "vite-plus/test";
import { BOTTOM, SETTINGS, TOP, behaviour, levelName, pathOf, pieces, start, volts, type State } from "./Quellen.ts";

const state = (over: Partial<State>): State => ({ ...start("batterie"), ...over });

describe("volts", () => {
  it("gives a battery 4.5 V, the power supply as set and a solar module 6 V only in the light", () => {
    expect(volts(state({}))).toBe(4.5);
    for (const setting of SETTINGS) expect(volts(state({ source: "netzgeraet", setting }))).toBe(setting);
    expect(volts(state({ source: "solar", light: true }))).toBe(6);
    expect(volts(state({ source: "solar", light: false }))).toBe(0);
  });
});

describe("behaviour", () => {
  it("lights the lamp and the LED when the plus pole is at the top", () => {
    const b = behaviour(state({}));
    expect(b.current).toBe(1);
    expect(b.lamp).toBeGreaterThan(0);
    expect(b.led).toBeGreaterThan(0);
  });
  it("keeps the lamp lit but darkens the LED when the source is turned around: the LED passes current one way only", () => {
    const b = behaviour(state({ turned: true }));
    expect(b.current).toBe(-1);
    expect(b.lamp).toBeGreaterThan(0);
    expect(b.led).toBe(0);
  });
  it("lights more brightly with more voltage", () => {
    const at = (setting: number) => behaviour(state({ source: "netzgeraet", setting })).lamp;
    expect(at(3)).toBeLessThan(at(4.5));
    expect(at(4.5)).toBeLessThan(at(6));
  });
  it("lets nothing flow without voltage", () => {
    const b = behaviour(state({ source: "solar", light: false }));
    expect(b).toMatchObject({ current: 0, lamp: 0, led: 0 });
    expect(pieces(b)).toEqual([]);
  });
});

describe("levelName", () => {
  it("names four steps of brightness", () => {
    expect(["dark", "dim", "medium", "bright"]).toEqual([0, 0.4, 0.7, 1].map(levelName));
  });
});

describe("pieces", () => {
  const first = (turned: boolean) => pieces(behaviour(state({ turned })));
  it("runs the current out of the plus pole at the top and into the minus pole at the bottom", () => {
    const list = first(false);
    expect(list[0]!.points[0]).toEqual(TOP);
    expect(list[2]!.points.at(-1)).toEqual(BOTTOM);
  });
  it("runs it the other way round when the source is turned", () => {
    const list = first(true);
    expect(list[0]!.points.at(-1)).toEqual(TOP);
    expect(list[2]!.points[0]).toEqual(BOTTOM);
    // the LED branch carries no current then
    expect(list).toHaveLength(3);
  });
  it("points every arrowhead the way the piece of wire under it runs", () => {
    for (const turned of [false, true]) {
      for (const p of pieces(behaviour(state({ turned })))) {
        const [x1, y1, x2, y2] = p.arrow;
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const under = p.points
          .slice(1)
          .map((pt, i) => [p.points[i]!, pt] as const)
          .find(([u, v]) => {
            const within = (a: number, lo: number, hi: number) => a >= Math.min(lo, hi) && a <= Math.max(lo, hi);
            return within(mx, u[0], v[0]) && within(my, u[1], v[1]);
          });
        expect(under, JSON.stringify(p)).toBeDefined();
        const dot = (x2 - x1) * (under![1][0] - under![0][0]) + (y2 - y1) * (under![1][1] - under![0][1]);
        expect(dot).toBeGreaterThan(0);
      }
    }
  });
  it("writes a piece as a path", () => {
    expect(
      pathOf({
        points: [
          [1, 2],
          [3, 4],
        ],
        stufe: 1,
        arrow: [1, 2, 3, 4],
      }),
    ).toBe("M1 2L3 4");
  });
});
