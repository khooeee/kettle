import { Circuit } from "../quantum/circuit";
import type { DensityMatrix } from "../quantum/density-matrix";
import { finalState } from "../quantum/final-state";
import type { Level } from "./level";

/** The state the player must reach: the result of the level's reference solution. */
export function levelTarget(level: Level): DensityMatrix {
  return finalState(Circuit.build(level.qubits, level.columns, level.locked, level.solution));
}
