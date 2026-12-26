import { percent } from "./percent";

/** What one line gives when read on its own, ignoring the other lines. */
export function lineReading(chanceOfOne: number): string {
  const chance = percent(chanceOfOne);
  if (chance === "0%") return "always 0";
  if (chance === "100%") return "always 1";
  return chance === "50%" ? "50/50" : `${chance} for 1`;
}
