import type { GateKind } from "./gate-kind";

/** A gate at one spot in the circuit: which qubit (row) and which step (column). */
export interface Placement {
  kind: GateKind;
  qubit: number;
  column: number;
}
