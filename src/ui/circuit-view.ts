import type { Circuit } from "../quantum/circuit";
import { gateGlyph } from "./gate-glyph";
import { s } from "./s";

const CELL = 56;
const LEFT = 40;
const TOP = 30;
const RIGHT = 10;

export interface CircuitViewOptions {
  /** The step whose state is on show, or null for the end of the circuit. */
  inspect: number | null;
  onSlot: (column: number, qubit: number) => void;
  onStep: (column: number) => void;
}

/** The circuit as an SVG grid: one wire per qubit, one slot per step. Step numbers along the top are clickable. */
export function circuitView(circuit: Circuit, options: CircuitViewOptions): SVGSVGElement {
  const width = LEFT + circuit.columns * CELL + RIGHT;
  const height = TOP + circuit.qubits * CELL;
  const svg = s("svg", { class: "circuit", width, height, viewBox: `0 0 ${width} ${height}` });
  if (options.inspect !== null) {
    svg.append(s("rect", { class: "inspect-band", x: x0(options.inspect) + 3, y: 2, width: CELL - 6, height: height - 4, rx: 8 }));
  }
  for (let q = 0; q < circuit.qubits; q++) {
    svg.append(
      s("text", { class: "wire-label", x: 4, y: cy(q) + 5 }, `q${q}`),
      s("line", { class: "wire", x1: LEFT, y1: cy(q), x2: width - RIGHT, y2: cy(q) }),
    );
  }
  for (let col = 0; col < circuit.columns; col++) {
    svg.append(stepLabel(col, options));
    const link = controlLink(circuit, col);
    if (link) svg.append(link);
    for (let q = 0; q < circuit.qubits; q++) svg.append(slot(circuit, col, q, options));
  }
  return svg;
}

const x0 = (col: number) => LEFT + col * CELL;
const cx = (col: number) => x0(col) + CELL / 2;
const cy = (q: number) => TOP + q * CELL + CELL / 2;

function stepLabel(col: number, options: CircuitViewOptions): SVGGElement {
  return s(
    "g",
    { class: `step${options.inspect === col ? " active" : ""}`, onclick: () => options.onStep(col) },
    s("title", {}, "Show the state after this step"),
    s("rect", { x: x0(col) + 8, y: 4, width: CELL - 16, height: TOP - 8, rx: 6 }),
    s("text", { x: cx(col), y: TOP - 10 }, String(col + 1)),
  );
}

/** The vertical line joining a step's control dots to the gates they control. */
function controlLink(circuit: Circuit, col: number): SVGLineElement | null {
  if (!circuit.isControlled(col)) return null;
  const rows = circuit
    .column(col)
    .flatMap((cell, q) => (cell && cell.kind !== "M" ? [q] : []));
  if (rows.length < 2) return null;
  return s("line", { class: "control-link", x1: cx(col), y1: cy(rows[0]), x2: cx(col), y2: cy(rows[rows.length - 1]) });
}

function slot(circuit: Circuit, col: number, q: number, options: CircuitViewOptions): SVGGElement {
  const cell = circuit.cell(col, q);
  const locked = cell?.locked ?? false;
  return s(
    "g",
    { class: `slot${locked ? " locked" : ""}`, onclick: locked ? null : () => options.onSlot(col, q) },
    s("rect", { class: "slot-bg", x: x0(col) + 4, y: cy(q) - CELL / 2 + 4, width: CELL - 8, height: CELL - 8, rx: 9 }),
    cell ? gateGlyph(cell, cx(col), cy(q), circuit.isControlled(col)) : null,
  );
}
