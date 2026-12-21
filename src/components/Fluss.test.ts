import { describe, expect, it } from "vite-plus/test";
import { arrowOn, fill, flow, fmt, nice, pick, random, readNumber, round, same, segments } from "./Fluss.ts";

describe("flow", () => {
  it("lays the dots closer and runs them faster for a larger current", () => {
    const small = flow(0.1, 1);
    const large = flow(1, 1);
    expect(large.gap).toBeLessThan(small.gap);
    expect(large.seconds).toBeLessThan(small.seconds * 5);
    expect(large.gap).toBeGreaterThan(0);
  });
  it("keeps the look within its bounds for currents beyond the scale", () => {
    expect(flow(50, 1)).toEqual(flow(1, 1));
    expect(flow(-1, 1)).toEqual(flow(0, 1));
  });
});

describe("random", () => {
  it("gives the same numbers for the same seed and others for another", () => {
    expect(random(3)()).toBe(random(3)());
    expect(random(3)()).not.toBe(random(4)());
  });
  it("picks from the list", () => {
    expect([10, 20, 30]).toContain(pick(random(1), [10, 20, 30]));
  });
});

describe("numbers", () => {
  it("rounds and compares as the display does", () => {
    expect(round(0.12345, 3)).toBe(0.123);
    expect(same(0.4, 0.4004, 3)).toBe(true);
    expect(same(0.4, 0.41, 3)).toBe(false);
    expect(nice(0.24, 3)).toBe(true);
    expect(nice(1 / 3, 3)).toBe(false);
  });
  it("writes the decimal separator of the language and no trailing zeros", () => {
    expect(fmt(0.4, 3, ",")).toBe("0,4");
    expect(fmt(12, 0, ".")).toBe("12");
  });
  it("fills the placeholders of a text", () => {
    expect(fill("{n} Ω und {n} V", { n: "5" })).toBe("5 Ω und 5 V");
  });
});

describe("arrowOn", () => {
  it("puts the arrowhead in the middle of the longest piece, pointing the way the path runs", () => {
    expect(segments("M50 128V40H220")).toEqual([
      { x1: 50, y1: 128, x2: 50, y2: 40 },
      { x1: 50, y1: 40, x2: 220, y2: 40 },
    ]);
    expect(arrowOn("M50 128V40H220")).toEqual({ x: 135, y: 40, deg: 0 });
    expect(arrowOn("M280 40H350V230H50V146").deg).toBe(180);
    expect(arrowOn("M100 40V230")).toEqual({ x: 100, y: 135, deg: 90 });
    expect(arrowOn("M0 0L30 40")).toEqual({ x: 15, y: 20, deg: (Math.atan2(40, 30) * 180) / Math.PI });
  });
});

describe("readNumber", () => {
  it("reads a number as a learner types it", () => {
    expect(readNumber("0,3")).toBe(0.3);
    expect(readNumber(" 0.3 A")).toBe(0.3);
    expect(readNumber("+6")).toBe(6);
    expect(readNumber("−2")).toBe(-2);
    expect(readNumber("6 e")).toBe(6);
    expect(readNumber("20 Ω")).toBe(20);
    expect(readNumber(",5")).toBe(0.5);
    expect(readNumber("")).toBeUndefined();
    expect(readNumber("abc")).toBeUndefined();
  });
});
