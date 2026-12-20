/** A dense square matrix of complex numbers, stored as separate real and imaginary arrays. */
export class ComplexMatrix {
  readonly re: Float64Array;
  readonly im: Float64Array;

  constructor(
    readonly dim: number,
    re?: Float64Array,
    im?: Float64Array,
  ) {
    this.re = re ?? new Float64Array(dim * dim);
    this.im = im ?? new Float64Array(dim * dim);
  }

  /** Builds a matrix from rows of [real, imaginary] pairs. */
  static fromRows(rows: [number, number][][]): ComplexMatrix {
    const m = new ComplexMatrix(rows.length);
    rows.forEach((row, r) =>
      row.forEach(([re, im], c) => {
        m.re[r * m.dim + c] = re;
        m.im[r * m.dim + c] = im;
      }),
    );
    return m;
  }

  copy(): ComplexMatrix {
    return new ComplexMatrix(this.dim, this.re.slice(), this.im.slice());
  }

  times(other: ComplexMatrix): ComplexMatrix {
    const n = this.dim;
    const out = new ComplexMatrix(n);
    for (let r = 0; r < n; r++) {
      for (let k = 0; k < n; k++) {
        const ar = this.re[r * n + k];
        const ai = this.im[r * n + k];
        if (ar === 0 && ai === 0) continue;
        for (let c = 0; c < n; c++) {
          const br = other.re[k * n + c];
          const bi = other.im[k * n + c];
          out.re[r * n + c] += ar * br - ai * bi;
          out.im[r * n + c] += ar * bi + ai * br;
        }
      }
    }
    return out;
  }

  /** Conjugate transpose, written U† in physics. */
  adjoint(): ComplexMatrix {
    const n = this.dim;
    const out = new ComplexMatrix(n);
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        out.re[c * n + r] = this.re[r * n + c];
        out.im[c * n + r] = -this.im[r * n + c];
      }
    }
    return out;
  }

  /** Largest difference between any two matching entries. */
  maxDifference(other: ComplexMatrix): number {
    let max = 0;
    for (let i = 0; i < this.re.length; i++) {
      max = Math.max(max, Math.hypot(this.re[i] - other.re[i], this.im[i] - other.im[i]));
    }
    return max;
  }
}
