import { ComplexMatrix } from "./complex-matrix";
import type { UnitaryKind } from "./gate-kind";

const r = Math.SQRT1_2;

/** The 2×2 matrix for each single-qubit gate. Columns are inputs (0, 1) and rows are outputs. */
export const GATE_MATRICES: Record<UnitaryKind, ComplexMatrix> = {
  H: ComplexMatrix.fromRows([
    [[r, 0], [r, 0]],
    [[r, 0], [-r, 0]],
  ]),
  X: ComplexMatrix.fromRows([
    [[0, 0], [1, 0]],
    [[1, 0], [0, 0]],
  ]),
  Y: ComplexMatrix.fromRows([
    [[0, 0], [0, -1]],
    [[0, 1], [0, 0]],
  ]),
  Z: ComplexMatrix.fromRows([
    [[1, 0], [0, 0]],
    [[0, 0], [-1, 0]],
  ]),
  S: ComplexMatrix.fromRows([
    [[1, 0], [0, 0]],
    [[0, 0], [0, 1]],
  ]),
  T: ComplexMatrix.fromRows([
    [[1, 0], [0, 0]],
    [[0, 0], [r, r]],
  ]),
};
