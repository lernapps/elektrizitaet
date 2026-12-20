// What the pages "Spannungsquellen" and "Gleich- und Wechselstrom" share: the technical current direction, the LED, cells in
// series, the shape of a voltage over time and the clock of the real-time pictures. Pure functions, no drawing.
import { pick } from "./Fluss.ts";

/** A direction along a wire: 1 is the way the wire is drawn, -1 the way back. */
export type Dir = 1 | -1;
export const flip = (d: Dir): Dir => (d === 1 ? -1 : 1);
/** A random direction. */
export const anyDir = (rand: () => number): Dir => pick(rand, [1, -1] as const);

/**
 * The technical current direction: outside the source the current runs out of the plus pole, through the consumer, into
 * the minus pole. `plus` is the end of the loop where the plus pole sits; the consumer's branch runs from there to the
 * other end. The result is the direction of the current in a branch that is drawn from the plus-end towards the other
 * end when `plus` is 1.
 */
export const branchCurrent = (plus: Dir): Dir => plus;

/** A LED passes current only in the direction its triangle points; there it lights. */
export const ledLit = (current: Dir, triangle: Dir): boolean => current === triangle;

/** A cell in a row of cells: its voltage and the end its plus pole faces (1 = right, -1 = left). */
export interface Cell {
  volts: number;
  plus: Dir;
}

/**
 * The voltage between the two free ends of cells in series: cells with the same orientation add, a cell turned around
 * subtracts. The result is the amount; the sign tells which end is plus.
 */
export const chainVolts = (cells: readonly Cell[]): number => cells.reduce((sum, c) => sum + c.plus * c.volts, 0);

/** What a learner who ignores the poles would say: all voltages added. */
export const sumVolts = (cells: readonly Cell[]): number => cells.reduce((sum, c) => sum + c.volts, 0);

/** The kinds of voltage over time the pictures draw. */
export type Wave = "konstant" | "fallend" | "pulsierend" | "sinus" | "rechteck";

/** The voltage in volts of a wave at the time t (in the unit of the period), with the sign `sign` for constant ones. */
export function waveAt(kind: Wave, t: number, period: number, sign: Dir = 1): number {
  const turn = t / period;
  switch (kind) {
    case "konstant":
      return sign * 4.5;
    case "fallend":
      return sign * (5 - 0.04 * t);
    case "pulsierend":
      return 3.5 + 2 * Math.sin(2 * Math.PI * turn);
    case "sinus":
      return 5.5 * Math.sin(2 * Math.PI * turn);
    case "rechteck":
      return (((turn % 1) + 1) % 1 < 0.5 ? 1 : -1) * 5;
  }
}
/** Whether the current changes its direction: the voltage takes both signs. */
export const alternates = (kind: Wave): boolean => kind === "sinus" || kind === "rechteck";

/** Seconds of the sweep of the real-time pictures: the time axis shows this long. */
export const SWEEP = 5;
/**
 * The time in seconds the real-time picture shows: it runs with the clock, one second per second, and starts again at the
 * end of the sweep. Never faster than real time.
 */
export const sweepTime = (startMs: number, nowMs: number, sweep: number = SWEEP): number =>
  (Math.max(0, nowMs - startMs) / 1000) % sweep;

/** The voltage in volts of the model source at the time t (s): direct (constant, sign `sign`) or alternating at f Hz. */
export const sourceVolts = (alternating: boolean, t: number, f: number, sign: Dir = 1): number =>
  alternating ? 6 * Math.sin(2 * Math.PI * f * t) : sign * 4.5;

/** How brightly a LED lights for a voltage u (volts) when its triangle points the way `triangle`: 0 to 1. */
export const ledLevel = (u: number, triangle: Dir): number => Math.max(0, Math.min(1, (u * triangle) / 6));
