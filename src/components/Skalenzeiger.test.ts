import { describe, expect, it } from "vite-plus/test";
import { angle, marks, onDial } from "./Skalenzeiger.ts";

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
