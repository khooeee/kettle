import type { Board } from "./board";

/** A free-play board with every gate and no goal. */
export function sandboxBoard(qubits: number): Board {
  return { qubits, columns: 10, gates: ["H", "X", "Y", "Z", "S", "T", "C", "M"], locked: [] };
}
