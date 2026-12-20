// Geometry of the circuit symbols the pictures of the source pages draw: cell, LED, lamp and alternating source. Every
// symbol sits on a wire and takes 19 units to each side of its centre, leads included.
import type { Dir } from "./Strom.ts";

/** How far a symbol reaches from its centre along the wire, leads included. */
export const SPAN = 19;

export interface Seg {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/** A point at `along` units along the wire and `across` units across it, for a wire that runs up and down or sideways. */
export const at = (x: number, y: number, vertical: boolean, along: number, across: number) =>
  vertical ? { x: x + across, y: y + along } : { x: x + along, y: y + across };

const seg = (x: number, y: number, vertical: boolean, a1: number, c1: number, a2: number, c2: number): Seg => {
  const p = at(x, y, vertical, a1, c1);
  const q = at(x, y, vertical, a2, c2);
  return { x1: p.x, y1: p.y, x2: q.x, y2: q.y };
};

/**
 * The cell symbol: a long thin plate (plus pole) and a short thick plate (minus pole), 14 units apart. `plus` is the
 * side of the long plate: 1 right or below the centre, -1 left or above it.
 */
export function cell(x: number, y: number, vertical: boolean, plus: Dir) {
  return {
    long: seg(x, y, vertical, 7 * plus, -20, 7 * plus, 20),
    short: seg(x, y, vertical, -7 * plus, -11, -7 * plus, 11),
    leads: [seg(x, y, vertical, 7 * plus, 0, SPAN * plus, 0), seg(x, y, vertical, -7 * plus, 0, -SPAN * plus, 0)],
  };
}

/** The LED symbol: a triangle that points the way the LED passes current, a bar at its tip, two arrows of light. */
export function led(x: number, y: number, vertical: boolean, triangle: Dir) {
  const corner = (a: number, c: number) => at(x, y, vertical, a, c);
  const pts = [corner(-9 * triangle, -11), corner(-9 * triangle, 11), corner(9 * triangle, 0)];
  return {
    triangle: pts.map((p) => `${p.x},${p.y}`).join(" "),
    bar: seg(x, y, vertical, 9 * triangle, -12, 9 * triangle, 12),
    leads: [
      seg(x, y, vertical, -SPAN * triangle, 0, -9 * triangle, 0),
      seg(x, y, vertical, 9 * triangle, 0, SPAN * triangle, 0),
    ],
    // two small arrows of light, leaving sideways from the triangle
    light: [seg(x, y, vertical, -2, -14, 4, -23), seg(x, y, vertical, 4, -11, 10, -20)],
  };
}

/** The rays around a lit lamp or LED: none when dark, up to eight, longer the brighter. */
export function rays(x: number, y: number, level: number, radius: number): Seg[] {
  const n = level <= 0 ? 0 : Math.max(2, Math.round(level * 8));
  const length = 4 + 8 * level;
  return Array.from({ length: n }, (_, i) => {
    const a = (Math.PI * 2 * i) / Math.max(n, 1) + Math.PI / 8;
    const r1 = radius + 4;
    const r2 = r1 + length;
    return { x1: x + r1 * Math.cos(a), y1: y + r1 * Math.sin(a), x2: x + r2 * Math.cos(a), y2: y + r2 * Math.sin(a) };
  });
}

/** One period of a sine as a path, the sign of the alternating source: starts at the left of the circle. */
export const tilde = (x: number, y: number): string =>
  `M${x - 9} ${y}C${x - 5} ${y - 12} ${x - 1} ${y - 12} ${x} ${y}S${x + 5} ${y + 12} ${x + 9} ${y}`;

/** Where the arrowhead of a straight piece of wire from (x1, y1) to (x2, y2) sits, and which way it points in degrees. */
export function pfeil(x1: number, y1: number, x2: number, y2: number, share = 0.5) {
  return {
    pfeilX: x1 + (x2 - x1) * share,
    pfeilY: y1 + (y2 - y1) * share,
    pfeilGrad: (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI,
  };
}
