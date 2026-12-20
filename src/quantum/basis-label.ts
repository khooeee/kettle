/** The outcome label for a basis-state index, top qubit first: index 1 of 2 qubits is "01". */
export function basisLabel(index: number, qubits: number): string {
  return index.toString(2).padStart(qubits, "0");
}
