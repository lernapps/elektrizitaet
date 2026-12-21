import type { Naiv } from "./typ.ts";

// Naive solvers (one or several) per generated block of the pages "spannungsquellen" and "gleich-wechselstrom". The rule it applies is
// the everyday one; on most seeds it must be wrong (rule exercise-needs-the-page).
const naiv: Record<string, Naiv | Naiv[]> = {
  // "Hertz are the changes": a frequency of f Hz changes direction f times a second, so f * t in t seconds. The page says: one
  // swing is there and back, so two changes.
  "gw-richtungswechsel": [
    (w) => Number(w["f"]) * Number(w["t"]),
    // "per second": the frequency doubled, without the time
    (w) => 2 * Number(w["f"]),
    // the largest number of the text
    (w) => Math.max(Number(w["f"]), Number(w["t"])),
  ],
  // "the changes per second are the frequency": n / t; the page says one cycle is two changes
  "gw-frequenz": [
    (w) => Number(w["n"]) / Number(w["t"]),
    (w) => Number(w["n"]) / 2,
    (w) => Math.max(Number(w["n"]), Number(w["t"])),
    (w) => Number(w["n"]) * Number(w["t"]),
  ],
};
export default naiv;
