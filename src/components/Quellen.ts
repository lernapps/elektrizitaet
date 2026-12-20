// Logic of the picture "Spannungsquellen ausprobieren": a battery, a power supply or a solar module drives a lamp and a LED.
// The wires run from the plus pole through the parts to the minus pole; turning the source around reverses them, and
// the LED, which passes current in one direction only, goes dark. Quellen.vue draws what this module works out.
import { type Dir, ledLit } from "./Strom.ts";

export type Source = "batterie" | "netzgeraet" | "solar";
export const SOURCES: readonly Source[] = ["batterie", "netzgeraet", "solar"];
/** The voltages of the power supply in volts. */
export const SETTINGS: readonly number[] = [3, 4.5, 6];

export interface State {
  source: Source;
  /** The voltage the power supply is set to. */
  setting: number;
  /** Whether light falls on the solar module. */
  light: boolean;
  /** Whether the source is turned around: its plus pole is then at the bottom of the picture. */
  turned: boolean;
}
export const start = (source: Source): State => ({ source, setting: 4.5, light: true, turned: false });

/** The voltage of the source in volts: a battery 4.5 V, the power supply as set, a solar module 6 V in the light, else 0 V. */
export function volts(s: State): number {
  if (s.source === "batterie") return 4.5;
  if (s.source === "netzgeraet") return s.setting;
  return s.light ? 6 : 0;
}

/** The triangle of the LED in the picture points down: the way the current runs when the plus pole is at the top. */
export const LED_TRIANGLE: Dir = 1;

export interface Behaviour {
  volts: number;
  /** The way the current runs in the branches (1 = downwards, from the top rail to the bottom rail), 0 when it does not. */
  current: Dir | 0;
  /** How brightly the lamp and the LED light, 0 to 1. */
  lamp: number;
  led: number;
}

/** What the circuit does for a state: the lamp lights with either pole up, the LED only when the plus pole is at the top. */
export function behaviour(s: State): Behaviour {
  const u = volts(s);
  const level = Math.min(1, u / 6);
  if (u === 0) return { volts: 0, current: 0, lamp: 0, led: 0 };
  const current: Dir = s.turned ? -1 : 1;
  return { volts: u, current, lamp: level, led: ledLit(current, LED_TRIANGLE) ? level : 0 };
}

/** The word for a brightness: dark, dim, medium or bright. */
export const levelName = (level: number): "dark" | "dim" | "medium" | "bright" =>
  level <= 0 ? "dark" : level <= 0.5 ? "dim" : level <= 0.75 ? "medium" : "bright";

type Point = readonly [number, number];
/** A piece of wire: its points in the direction of the current, how strong the current is, and where its arrowhead sits. */
export interface Piece {
  points: Point[];
  stufe: number;
  arrow: readonly [number, number, number, number];
}

/** The top and bottom terminal of the source box, the rails and the two branches. */
export const TOP: Point = [50, 88];
export const BOTTOM: Point = [50, 192];
const RAIL_TOP = 40;
const RAIL_BOTTOM = 240;
export const LAMP_X = 150;
export const LED_X = 270;

/**
 * The pieces of wire with the current in them. With the plus pole at the top the current runs from the top terminal along
 * the top rail, down through the lamp and the LED and back along the bottom rail to the minus pole; turned around, it runs
 * the other way. A piece without current is left out.
 */
export function pieces(b: Behaviour): Piece[] {
  if (b.current === 0) return [];
  const down = b.current === 1;
  // the beads run at one pace everywhere: this picture is about the direction, not about how strong the current is
  const all = 1;
  const order = <T>(list: T[]): T[] => (down ? list : [...list].reverse());
  const pts = (list: Point[]): Point[] => order(list);
  const arrow = (a: Point, c: Point) =>
    down ? ([a[0], a[1], c[0], c[1]] as const) : ([c[0], c[1], a[0], a[1]] as const);
  const out: Piece[] = [
    {
      points: pts([TOP, [50, RAIL_TOP], [LAMP_X, RAIL_TOP]]),
      stufe: all,
      arrow: arrow([50, RAIL_TOP], [LAMP_X, RAIL_TOP]),
    },
    {
      points: pts([
        [LAMP_X, RAIL_TOP],
        [LAMP_X, RAIL_BOTTOM],
      ]),
      stufe: 1,
      arrow: arrow([LAMP_X, 60], [LAMP_X, 100]),
    },
    {
      points: pts([[LAMP_X, RAIL_BOTTOM], [50, RAIL_BOTTOM], BOTTOM]),
      stufe: all,
      arrow: arrow([LAMP_X, RAIL_BOTTOM], [50, RAIL_BOTTOM]),
    },
  ];
  if (b.led > 0) {
    out.push(
      {
        points: pts([
          [LAMP_X, RAIL_TOP],
          [LED_X, RAIL_TOP],
        ]),
        stufe: 1,
        arrow: arrow([LAMP_X, RAIL_TOP], [LED_X, RAIL_TOP]),
      },
      {
        points: pts([
          [LED_X, RAIL_TOP],
          [LED_X, RAIL_BOTTOM],
        ]),
        stufe: 1,
        arrow: arrow([LED_X, 60], [LED_X, 100]),
      },
      {
        points: pts([
          [LED_X, RAIL_BOTTOM],
          [LAMP_X, RAIL_BOTTOM],
        ]),
        stufe: 1,
        arrow: arrow([LED_X, RAIL_BOTTOM], [LAMP_X, RAIL_BOTTOM]),
      },
    );
  }
  return out;
}

/** The path of a piece as an SVG path. */
export const pathOf = (p: Piece): string => p.points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join("");
