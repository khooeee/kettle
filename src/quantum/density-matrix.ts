import type { Complex } from "./complex";
import { ComplexMatrix } from "./complex-matrix";
import { qubitMask } from "./qubit-mask";

const PURE_TOLERANCE = 1e-9;

/**
 * The full state of a few qubits. Unlike a plain list of amplitudes, a density matrix
 * can also hold the "mixed" states left behind when a qubit is measured mid-circuit.
 */
export class DensityMatrix {
  private constructor(
    readonly qubits: number,
    private readonly rho: ComplexMatrix,
  ) {}

  /** Every qubit starts at 0. */
  static allZero(qubits: number): DensityMatrix {
    const rho = new ComplexMatrix(1 << qubits);
    rho.re[0] = 1;
    return new DensityMatrix(qubits, rho);
  }

  /** Runs a gate: ρ → U ρ U†. */
  applyUnitary(u: ComplexMatrix): DensityMatrix {
    return new DensityMatrix(this.qubits, u.times(this.rho).times(u.adjoint()));
  }

  /**
   * Measures one qubit without peeking at the result. The odds stay the same, but the
   * links between its 0 and 1 halves vanish, so those halves can no longer interfere.
   */
  measure(qubit: number): DensityMatrix {
    const mask = qubitMask(this.qubits, qubit);
    const out = this.rho.copy();
    const n = out.dim;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if ((r & mask) === (c & mask)) continue;
        out.re[r * n + c] = 0;
        out.im[r * n + c] = 0;
      }
    }
    return new DensityMatrix(this.qubits, out);
  }

  /** The chance of each outcome, indexed like basisLabel. */
  probabilities(): number[] {
    const n = this.rho.dim;
    return Array.from({ length: n }, (_, i) => Math.max(0, this.rho.re[i * n + i]));
  }

  /** The chance that one qubit reads 1, whatever the others read. */
  chanceOfOne(qubit: number): number {
    const mask = qubitMask(this.qubits, qubit);
    return this.probabilities().reduce((sum, p, i) => (i & mask ? sum + p : sum), 0);
  }

  /** 1 for a pure superposition; below 1 once measurement has mixed it. */
  purity(): number {
    let sum = 0;
    for (let i = 0; i < this.rho.re.length; i++) sum += this.rho.re[i] ** 2 + this.rho.im[i] ** 2;
    return sum;
  }

  /**
   * The amplitude of each outcome for a pure state, turned so the first most likely
   * outcome points right (overall phase can't be observed). Null for mixed states.
   */
  amplitudes(): Complex[] | null {
    if (this.purity() < 1 - PURE_TOLERANCE) return null;
    const n = this.rho.dim;
    const probs = this.probabilities();
    const max = Math.max(...probs);
    const ref = probs.findIndex((p) => p > max - PURE_TOLERANCE);
    const scale = 1 / Math.sqrt(probs[ref]);
    return probs.map((_, i) => ({ re: this.rho.re[i * n + ref] * scale, im: this.rho.im[i * n + ref] * scale }));
  }

  /** How far apart two states are, phase included. 0 means identical. */
  distance(other: DensityMatrix): number {
    return this.rho.maxDifference(other.rho);
  }
}
