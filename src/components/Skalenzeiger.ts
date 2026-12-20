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
