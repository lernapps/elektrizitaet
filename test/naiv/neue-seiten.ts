import type { Naiv } from "./typ.ts";

// One naive solver per generated block of the pages "spannungsquellen" and "gleich-wechselstrom". The rule it applies is
// the everyday one; on most seeds it must be wrong (rule exercise-needs-the-page).
const naiv: Record<string, Naiv> = {
  // "Hertz are the changes": a frequency of f Hz changes direction f times a second, so f * t in t seconds. The page says: one
  // swing is there and back, so two changes.
  "gw-richtungswechsel": (w) => Number(w["f"]) * Number(w["t"]),
};
export default naiv;
