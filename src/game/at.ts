import type { GateKind } from "../quantum/gate-kind";
import type { Placement } from "../quantum/placement";

/** Shorthand for writing level data: the gate `kind` on `qubit` at step `column`. */
export function at(kind: GateKind, qubit: number, column: number): Placement {
  return { kind, qubit, column };
}
