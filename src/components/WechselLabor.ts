// Logic of the picture "Gleich- und Wechselstrom ausprobieren": a source drives two LEDs that sit side by side, one
// pointing down and one pointing up. A direct voltage keeps its direction: one LED lights all the time. An alternating
// voltage changes its direction again and again: the LEDs light in turn, a pointer swings, a trace is drawn over the time.
// The picture runs with the clock, one second per second, and never faster (see sweepTime in Strom.ts). The alternating
// source is slow on purpose: at most 1.5 Hz, so that the two LEDs together light up no more than three times a second (WCAG 2.3.1).
import { type Dir, ledLevel, sourceVolts } from "./Strom.ts";
import type { Piece } from "./Quellen.ts";

export interface Mode {
  alternating: boolean;
  /** The frequency of the alternating source in hertz. */
  f: number;
  /** The direction of the direct voltage: 1 when the plus pole is at the top. */
  sign: Dir;
}
export const FREQUENCIES: readonly number[] = [0.25, 0.5, 0.75, 1, 1.25, 1.5];
export const start = (): Mode => ({ alternating: false, f: 1, sign: 1 });

/** The voltage of the source at the time t in seconds. */
export const voltage = (m: Mode, t: number): number => sourceVolts(m.alternating, t, m.f, m.sign);

/** How brightly the LEDs light at the time t: the LED A (triangle down) for a positive voltage, the LED B for a negative one. */
export function leds(m: Mode, t: number): { a: number; b: number } {
  const u = voltage(m, t);
  return { a: ledLevel(u, 1), b: ledLevel(u, -1) };
}

/** The word for what the LEDs do in a mode, for the line under the picture. */
export function behaviour(m: Mode): "directA" | "directB" | "alternating" {
  return m.alternating ? "alternating" : m.sign === 1 ? "directA" : "directB";
}

/** A voltage this small does not drive the LEDs. */
const THRESHOLD = 0.3;

export const TOP: readonly [number, number] = [50, 76];
export const BOTTOM: readonly [number, number] = [50, 114];
export const RAIL_TOP = 30;
export const RAIL_BOTTOM = 160;
export const A_X = 150;
export const B_X = 250;

/**
 * The pieces of wire with the current in them at a voltage u: with a positive voltage the current runs out of the top pole
 * and down through LED A, with a negative one out of the bottom pole and up through LED B. Without voltage there is none.
 * The beads always run at the same pace; the direction is what changes. `xDown` and `xUp` are the branches of the LED whose
 * triangle points down and of the one that points up.
 */
export function pieces(u: number, xDown: number = A_X, xUp: number = B_X): Piece[] {
  if (Math.abs(u) < THRESHOLD) return [];
  const down = u > 0;
  const x = down ? xDown : xUp;
  const order = <T>(list: T[]): T[] => (down ? list : [...list].reverse());
  const arrow = (x1: number, y1: number, x2: number, y2: number) =>
    down ? ([x1, y1, x2, y2] as const) : ([x2, y2, x1, y1] as const);
  return [
    { points: order([[...TOP], [50, RAIL_TOP], [x, RAIL_TOP]]), stufe: 1, arrow: arrow(50, RAIL_TOP, x, RAIL_TOP) },
    {
      points: order([
        [x, RAIL_TOP],
        [x, RAIL_BOTTOM],
      ]),
      stufe: 1,
      arrow: arrow(x, 50, x, 70),
    },
    {
      points: order([[x, RAIL_BOTTOM], [50, RAIL_BOTTOM], [...BOTTOM]]),
      stufe: 1,
      arrow: arrow(x, RAIL_BOTTOM, 50, RAIL_BOTTOM),
    },
  ];
}

/** The samples of the trace of the voltage from 0 to t seconds, a point every 20 ms. */
export function trace(m: Mode, t: number): [number, number][] {
  const out: [number, number][] = [];
  const n = Math.floor(t / 0.02);
  for (let i = 0; i <= n; i++) out.push([i * 0.02, voltage(m, i * 0.02)]);
  if (n * 0.02 < t) out.push([t, voltage(m, t)]);
  return out;
}

/** The place of a point of the trace in the graph: 60 units per second, 6.5 units per volt, zero at y = 395. */
export const GRAPH = { x0: 40, y0: 395, perSecond: 60, perVolt: 6.5 };
export const graphX = (t: number): number => GRAPH.x0 + GRAPH.perSecond * t;
export const graphY = (u: number): number => GRAPH.y0 - GRAPH.perVolt * u;
export const tracePath = (points: readonly (readonly [number, number])[]): string =>
  points.map(([t, u], i) => `${i === 0 ? "M" : "L"}${graphX(t).toFixed(1)} ${graphY(u).toFixed(1)}`).join("");
