import { describe, expect, it } from "vite-plus/test";
import { angle, dial, marks, onDial } from "./Skalenzeiger.ts";

describe("angle", () => {
  it("turns the needle from -60 to +60 degrees over the scale, with the zero in the middle for a scale about zero", () => {
    expect(angle(0, 0, 12)).toBe(-60);
    expect(angle(12, 0, 12)).toBe(60);
    expect(angle(6, 0, 12)).toBe(0);
    expect(angle(0, -6, 6)).toBe(0);
    expect(angle(-6, -6, 6)).toBe(-60);
  });
  it("keeps the needle on the scale", () => {
    expect(angle(100, 0, 12)).toBe(60);
    expect(angle(-100, -6, 6)).toBe(-60);
  });
});

describe("marks", () => {
  it("has a mark at every step including both ends", () => {
    expect(marks(-6, 6, 3).map((m) => m.value)).toEqual([-6, -3, 0, 3, 6]);
    expect(marks(0, 12, 3).map((m) => m.angle)).toEqual([-60, -30, 0, 30, 60]);
  });
});

describe("onDial", () => {
  it("measures from the pivot, 0 degrees straight up", () => {
    expect(onDial(100, 100, 10, 0)).toEqual({ x: 100, y: 90 });
    const right = onDial(100, 100, 10, 90);
    expect(right.x).toBeCloseTo(110, 9);
    expect(right.y).toBeCloseTo(100, 9);
  });
});

describe("dial", () => {
  it("gives a round end, at most 20 marks and at most six numbers", () => {
    for (const largest of [0.06, 0.1, 0.25, 0.6, 0.9, 1.2, 3, 4.8, 6, 9, 12]) {
      const d = dial(largest);
      expect(d.max).toBeGreaterThanOrEqual(largest);
      expect(d.max / d.step).toBeLessThanOrEqual(20);
      expect(d.max / d.label).toBeLessThanOrEqual(5);
      expect(Number.isInteger(Math.round((d.label / d.step) * 1e6) / 1e6)).toBe(true);
    }
    expect(dial(0.9)).toEqual({ max: 1, step: 0.05, label: 0.2 });
    expect(dial(12)).toEqual({ max: 12, step: 1, label: 3 });
  });
});
