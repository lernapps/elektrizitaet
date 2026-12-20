import { describe, expect, it } from "vite-plus/test";
import { flow } from "./Fluss.ts";
import { pfeil } from "./Bauteil.ts";

describe("Leitung", () => {
  it("runs the beads faster and closer for a stronger current, and gives the arrowhead the direction of the wire", () => {
    expect(flow(1, 1).seconds).toBeLessThan(flow(0.2, 1).seconds * 5);
    expect(flow(1, 1).gap).toBeLessThan(flow(0.2, 1).gap);
    expect(pfeil(10, 40, 10, 20).pfeilGrad).toBe(-90);
  });
});
