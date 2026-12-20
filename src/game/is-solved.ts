import type { DensityMatrix } from "../quantum/density-matrix";
import type { Level } from "./level";

const TOLERANCE = 1e-6;

/** Solved when the bars match the target, and the phase arrows too for phase levels. */
export function isSolved(level: Level, state: DensityMatrix, target: DensityMatrix): boolean {
  if (level.matchPhase) return state.distance(target) < TOLERANCE;
  const want = target.probabilities();
  return state.probabilities().every((p, i) => Math.abs(p - want[i]) < TOLERANCE);
}
