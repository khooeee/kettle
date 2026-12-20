/**
 * The bit for one qubit inside a basis-state index. Qubit 0 (the top wire) is the
 * most significant bit, so the label "01" means q0 = 0 and q1 = 1.
 */
export function qubitMask(qubits: number, qubit: number): number {
  return 1 << (qubits - 1 - qubit);
}
