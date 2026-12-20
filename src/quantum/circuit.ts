import type { GateKind } from "./gate-kind";
import type { Placement } from "./placement";

/** One occupied slot. Locked gates belong to the puzzle and can't be moved. */
export interface Cell {
  kind: GateKind;
  locked: boolean;
}

/** A grid of gates: one row per qubit, one column per step. Immutable; edits return a new circuit. */
export class Circuit {
  private constructor(
    readonly qubits: number,
    readonly columns: number,
    private readonly cells: readonly (Cell | null)[],
  ) {}

  static build(qubits: number, columns: number, locked: Placement[] = [], placed: Placement[] = []): Circuit {
    const cells: (Cell | null)[] = new Array(qubits * columns).fill(null);
    const put = (p: Placement, isLocked: boolean) => {
      if (p.qubit < 0 || p.qubit >= qubits || p.column < 0 || p.column >= columns) {
        throw new Error(`Gate outside the circuit: ${JSON.stringify(p)}`);
      }
      cells[p.column * qubits + p.qubit] = { kind: p.kind, locked: isLocked };
    };
    placed.forEach((p) => put(p, false));
    locked.forEach((p) => put(p, true));
    return new Circuit(qubits, columns, cells);
  }

  cell(column: number, qubit: number): Cell | null {
    return this.cells[column * this.qubits + qubit];
  }

  /** The cells of one step, top qubit first. */
  column(column: number): (Cell | null)[] {
    return this.cells.slice(column * this.qubits, (column + 1) * this.qubits);
  }

  /** Whether a step has a control dot, which turns its other gates into controlled gates. */
  isControlled(column: number): boolean {
    return this.column(column).some((cell) => cell?.kind === "C");
  }

  place(column: number, qubit: number, kind: GateKind): Circuit {
    return this.edit(column, qubit, { kind, locked: false });
  }

  remove(column: number, qubit: number): Circuit {
    return this.edit(column, qubit, null);
  }

  /** The gates the player added, not counting locked ones. */
  playerGates(): Placement[] {
    return this.cells.flatMap((cell, i) =>
      cell && !cell.locked ? [{ kind: cell.kind, qubit: i % this.qubits, column: Math.floor(i / this.qubits) }] : [],
    );
  }

  private edit(column: number, qubit: number, value: Cell | null): Circuit {
    if (this.cell(column, qubit)?.locked) return this;
    const cells = this.cells.slice();
    cells[column * this.qubits + qubit] = value;
    return new Circuit(this.qubits, this.columns, cells);
  }
}
