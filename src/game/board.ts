import type { GateKind } from "../quantum/gate-kind";
import type { Placement } from "../quantum/placement";

/** The playing field: its size, the gates on offer, and any gates fixed in place. */
export interface Board {
  qubits: number;
  columns: number;
  gates: GateKind[];
  locked: Placement[];
}
