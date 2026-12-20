import { describe, expect, it } from "vite-plus/test";
import { SPAN, at, cell, led, pfeil, rays, tilde } from "./Bauteil.ts";

describe("cell", () => {
  it("puts the long thin plate on the plus side, for a wire from left to right and for one up and down", () => {
    expect(cell(100, 50, false, 1).long.x1).toBe(107);
    expect(cell(100, 50, false, -1).long.x1).toBe(93);
    expect(cell(100, 50, true, 1).long.y1).toBe(57);
    expect(cell(100, 50, true, -1).long.y1).toBe(43);
  });
  it("draws the long plate longer than the short one, with leads of the span", () => {
    const c = cell(0, 0, false, 1);
    expect(Math.abs(c.long.y2 - c.long.y1)).toBeGreaterThan(Math.abs(c.short.y2 - c.short.y1));
    expect(Math.max(...c.leads.map((l) => Math.abs(l.x2)))).toBe(SPAN);
  });
});

describe("led", () => {
  it("points the triangle the way it passes current, the bar at its tip", () => {
    const right = led(100, 50, false, 1);
    expect(right.bar.x1).toBe(109);
    expect(right.triangle.split(" ")[2]).toBe("109,50");
    const left = led(100, 50, false, -1);
    expect(left.bar.x1).toBe(91);
    expect(left.triangle.split(" ")[2]).toBe("91,50");
    expect(led(100, 50, true, 1).bar.y1).toBe(59);
  });
});

describe("rays", () => {
  it("shows none for a dark part and more and longer rays the brighter it is", () => {
    expect(rays(0, 0, 0, 16)).toHaveLength(0);
    const dim = rays(0, 0, 0.25, 16);
    const bright = rays(0, 0, 1, 16);
    expect(dim.length).toBeGreaterThan(0);
    expect(bright.length).toBeGreaterThan(dim.length);
    const length = (r: { x1: number; y1: number; x2: number; y2: number }) => Math.hypot(r.x2 - r.x1, r.y2 - r.y1);
    expect(length(bright[0]!)).toBeGreaterThan(length(dim[0]!));
  });
});

describe("geometry helpers", () => {
  it("places a point along and across a wire", () => {
    expect(at(10, 20, false, 5, 3)).toEqual({ x: 15, y: 23 });
    expect(at(10, 20, true, 5, 3)).toEqual({ x: 13, y: 25 });
  });
  it("points the arrowhead from the start of a piece of wire to its end", () => {
    expect(pfeil(0, 0, 10, 0).pfeilGrad).toBe(0);
    expect(pfeil(0, 0, 0, 10).pfeilGrad).toBe(90);
    expect(pfeil(10, 0, 0, 0).pfeilGrad).toBe(180);
    expect(pfeil(0, 0, 10, 20, 0.5)).toMatchObject({ pfeilX: 5, pfeilY: 10 });
  });
  it("draws the sign of the alternating source inside its circle", () => {
    expect(tilde(50, 50)).toMatch(/^M41 50/);
  });
});
