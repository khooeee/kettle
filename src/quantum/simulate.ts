import type { Circuit } from "./circuit";
import { DensityMatrix } from "./density-matrix";
import { embedGate } from "./embed-gate";
import { GATE_MATRICES } from "./gate-matrices";

/**
 * Runs a circuit step by step. Returns the state before the first step, then the
 * state after each step, so the last entry is the final state.
 */
export function simulate(circuit: Circuit): DensityMatrix[] {
  let state = DensityMatrix.allZero(circuit.qubits);
  const states = [state];
  for (let column = 0; column < circuit.columns; column++) {
    state = applyStep(state, circuit, column);
    states.push(state);
  }
  return states;
}

/** Gates in one step act on different qubits, so their order doesn't matter. Measurements go last. */
function applyStep(state: DensityMatrix, circuit: Circuit, column: number): DensityMatrix {
  const cells = circuit.column(column);
  const controls = cells.flatMap((cell, q) => (cell?.kind === "C" ? [q] : []));
  cells.forEach((cell, q) => {
    if (!cell || cell.kind === "C" || cell.kind === "M") return;
    state = state.applyUnitary(embedGate(circuit.qubits, GATE_MATRICES[cell.kind], q, controls));
  });
  cells.forEach((cell, q) => {
    if (cell?.kind === "M") state = state.measure(q);
  });
  return state;
}
