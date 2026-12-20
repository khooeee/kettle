import type { Circuit } from "./circuit";
import type { DensityMatrix } from "./density-matrix";
import { simulate } from "./simulate";

/** The state after the whole circuit has run. */
export function finalState(circuit: Circuit): DensityMatrix {
  const states = simulate(circuit);
  return states[states.length - 1];
}
