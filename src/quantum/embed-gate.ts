import { ComplexMatrix } from "./complex-matrix";
import { qubitMask } from "./qubit-mask";

/**
 * Lifts a 2×2 gate on one qubit to a matrix over the whole register. When controls
 * are given, the gate only acts on basis states where every control qubit is 1.
 */
export function embedGate(qubits: number, gate: ComplexMatrix, target: number, controls: number[] = []): ComplexMatrix {
  const dim = 1 << qubits;
  const out = new ComplexMatrix(dim);
  const targetBit = qubitMask(qubits, target);
  const controlMask = controls.reduce((mask, q) => mask | qubitMask(qubits, q), 0);
  for (let input = 0; input < dim; input++) {
    if ((input & controlMask) !== controlMask) {
      out.re[input * dim + input] = 1;
      continue;
    }
    const inBit = input & targetBit ? 1 : 0;
    for (let outBit = 0; outBit < 2; outBit++) {
      const output = outBit ? input | targetBit : input & ~targetBit;
      out.re[output * dim + input] = gate.re[outBit * 2 + inBit];
      out.im[output * dim + input] = gate.im[outBit * 2 + inBit];
    }
  }
  return out;
}
