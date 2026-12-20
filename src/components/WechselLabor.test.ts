import { describe, expect, it } from "vite-plus/test";
import { SWEEP, sweepTime } from "./Strom.ts";
import {
  BOTTOM,
  FREQUENCIES,
  TOP,
  behaviour,
  graphX,
  graphY,
  leds,
  pieces,
  start,
  trace,
  tracePath,
  voltage,
  type Mode,
} from "./WechselLabor.ts";

const direct = (sign: 1 | -1): Mode => ({ ...start(), sign });
const alternating = (f: number): Mode => ({ alternating: true, f, sign: 1 });

describe("real time", () => {
  it("runs one second per second and never faster", () => {
    expect(sweepTime(1000, 1000)).toBe(0);
    expect(sweepTime(1000, 1500)).toBeCloseTo(0.5, 9);
    expect(sweepTime(1000, 2000)).toBeCloseTo(1, 9);
    expect(sweepTime(0, 3000)).toBeCloseTo(3, 9);
    // after the sweep it starts again
    expect(sweepTime(0, SWEEP * 1000 + 250)).toBeCloseTo(0.25, 9);
    // a clock that stands before the start gives 0
    expect(sweepTime(2000, 1000)).toBe(0);
  });
  it("lets an alternating voltage of 1 Hz take exactly one second for one swing, 0.5 Hz two seconds", () => {
    const one = alternating(1);
    expect(voltage(one, 0.25)).toBeCloseTo(6, 9);
    expect(voltage(one, 0.5)).toBeCloseTo(0, 9);
    expect(voltage(one, 0.75)).toBeCloseTo(-6, 9);
    expect(voltage(one, 1)).toBeCloseTo(0, 9);
    const slow = alternating(0.5);
    expect(voltage(slow, 0.5)).toBeCloseTo(6, 9);
    expect(voltage(slow, 1.5)).toBeCloseTo(-6, 9);
    // at the same time on the clock: the swing of 1 Hz is twice as far on
    const at = (m: Mode, ms: number) => voltage(m, sweepTime(0, ms));
    expect(at(one, 250)).toBeCloseTo(6, 9);
    expect(at(slow, 250)).toBeCloseTo(6 * Math.sin(Math.PI / 4), 9);
  });
  it("keeps the two LEDs together within three lightings per second", () => {
    expect(Math.max(...FREQUENCIES) * 2).toBeLessThanOrEqual(3);
  });
});

describe("direct voltage", () => {
  it("keeps one LED lit all the time and the other dark, the one the current direction allows", () => {
    for (const t of [0, 0.7, 2.2, 4.9]) {
      expect(leds(direct(1), t).a).toBeGreaterThan(0);
      expect(leds(direct(1), t).b).toBe(0);
      expect(leds(direct(-1), t).a).toBe(0);
      expect(leds(direct(-1), t).b).toBeGreaterThan(0);
    }
    expect(behaviour(direct(1))).toBe("directA");
    expect(behaviour(direct(-1))).toBe("directB");
  });
  it("never changes the sign of its voltage over the whole sweep", () => {
    for (const sign of [1, -1] as const) {
      const signs = new Set(trace(direct(sign), SWEEP).map(([, u]) => Math.sign(u)));
      expect(signs).toEqual(new Set([sign]));
    }
  });
});

describe("alternating voltage", () => {
  it("lights the two LEDs in turn and never both at once", () => {
    const m = alternating(1);
    let a = 0;
    let b = 0;
    for (let t = 0; t < 1; t += 0.01) {
      const l = leds(m, t);
      expect(l.a > 0 && l.b > 0).toBe(false);
      if (l.a > 0) a++;
      if (l.b > 0) b++;
    }
    expect(a).toBeGreaterThan(30);
    expect(b).toBeGreaterThan(30);
    expect(behaviour(m)).toBe("alternating");
  });
  it("takes both signs in every period", () => {
    for (const f of FREQUENCIES) {
      const signs = new Set(trace(alternating(f), 1 / f).map(([, u]) => Math.sign(Math.round(u * 1000) / 1000)));
      expect(signs.has(1) && signs.has(-1), `${f} Hz`).toBe(true);
    }
  });
});

describe("pieces", () => {
  it("runs the current out of the top pole and down through LED A for a positive voltage", () => {
    const p = pieces(4.5);
    expect(p[0]!.points[0]).toEqual([...TOP]);
    expect(p[2]!.points.at(-1)).toEqual([...BOTTOM]);
    expect(p[1]!.points[0]![1]).toBeLessThan(p[1]!.points[1]![1]);
  });
  it("runs it out of the bottom pole and up through LED B for a negative voltage", () => {
    const p = pieces(-4.5);
    expect(p[0]!.points.at(-1)).toEqual([...TOP]);
    expect(p[2]!.points[0]).toEqual([...BOTTOM]);
    expect(p[1]!.points[0]![1]).toBeGreaterThan(p[1]!.points[1]![1]);
  });
  it("has no current without voltage", () => {
    expect(pieces(0)).toEqual([]);
    expect(pieces(0.1)).toEqual([]);
  });
});

describe("graph", () => {
  it("draws 60 units per second, upwards for positive voltage", () => {
    expect(graphX(0)).toBe(40);
    expect(graphX(5)).toBe(340);
    expect(graphY(6)).toBeLessThan(graphY(0));
    expect(graphY(-6)).toBeGreaterThan(graphY(0));
  });
  it("writes a trace as a path from its first to its last sample", () => {
    const path = tracePath(trace(alternating(1), 1));
    expect(path.startsWith("M40.0 395.0")).toBe(true);
    expect(trace(alternating(1), 1).at(-1)![0]).toBeCloseTo(1, 9);
  });
});
