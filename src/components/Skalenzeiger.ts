// Logic of the pointer instrument with a scale: the turn of the needle and the marks of the scale. With a negative
// minimum the zero is in the middle and the needle swings both ways, as a voltmeter for alternating voltage does.

/** The turn of the needle in degrees: -60 at the minimum of the scale, +60 at its maximum. */
export const angle = (value: number, min: number, max: number): number =>
  -60 + (120 * (Math.max(min, Math.min(max, value)) - min)) / (max - min);

/** The marks of the scale: a value and its angle. */
export function marks(min: number, max: number, step: number) {
  const list: { value: number; angle: number }[] = [];
  for (let v = min; v <= max + 1e-9; v += step)
    list.push({ value: Math.round(v * 100) / 100, angle: angle(v, min, max) });
  return list;
}

/** A point at `radius` from the pivot of the needle in the direction of an angle (0 = straight up). */
export const onDial = (pivotX: number, pivotY: number, radius: number, degrees: number) => ({
  x: pivotX + radius * Math.sin((degrees * Math.PI) / 180),
  y: pivotY - radius * Math.cos((degrees * Math.PI) / 180),
});

/**
 * A scale for readings from 0 up to `largest`, as a school meter has one: a round end, a mark every `step` (at most 20
 * marks) and a number every `label` (at most six numbers). Readings between two marks are read off between them.
 */
export function dial(largest: number): { max: number; step: number; label: number } {
  const ENDS = [0.1, 0.2, 0.3, 0.5, 0.6, 1, 1.2, 1.5, 2, 3, 5, 6, 10, 12, 15, 20, 30, 50];
  const max = ENDS.find((e) => e >= largest - 1e-9) ?? largest;
  const STEPS = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5];
  const fits = (s: number) => Math.abs(max / s - Math.round(max / s)) < 1e-9;
  const fits2 = (a: number, b: number) => Math.abs(a / b - Math.round(a / b)) < 1e-9;
  const step = STEPS.find((s) => fits(s) && max / s <= 20)!;
  const LABELS = [0.05, 0.1, 0.2, 0.3, 0.5, 1, 2, 3, 5, 10];
  const label = LABELS.find((s) => s >= step && fits(s) && fits2(s, step) && max / s <= 5)!;
  return { max, step, label };
}
