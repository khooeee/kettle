import type { Circuit } from "../quantum/circuit";
import type { DensityMatrix } from "../quantum/density-matrix";
import type { GateKind } from "../quantum/gate-kind";
import { GATE_STYLE } from "./gate-style";
import { h } from "./h";
import { icon } from "./icon";
import { lineLabel } from "./line-label";
import { lineReading } from "./line-reading";
import { LINE_STYLE } from "./line-style";

interface Options {
  guided: boolean;
  steps: number;
  tool: GateKind;
  inspect: number | null;
  /** The state after the last step, shown at the end of each line. */
  end: DensityMatrix;
  onSlot: (column: number, qubit: number) => void;
}

export function circuitView(circuit: Circuit, options: Options): HTMLElement {
  const { guided, inspect } = options;
  const count = options.steps;
  // One qubit has only one digit, so there is nothing to match up.
  const labelled = circuit.qubits > 1;
  const lineName = (q: number) => labelled ? LINE_STYLE[q].name : q + 1;
  const grid = h("div", {
    class: labelled ? "circuit labelled" : "circuit",
    style: `--columns:${Math.max(1, count)};--wires:${circuit.qubits}`,
    role: "group",
    "aria-label": "Circuit from left to right",
  });
  for (let row = 0; row < circuit.qubits; row++) {
    grid.append(h("div", { class: "wire", style: `grid-row:${row + 1}` },
      labelled && lineLabel(row),
      h("span", { class: "bit", "aria-label": "Starts at 0" }, "0"),
      h("span", { class: "line" }),
    ));
  }
  for (let col = 0; col < count; col++) {
    const column = circuit.column(col);
    if (circuit.isControlled(col)) {
      const rows = column.flatMap((cell, q) => cell && cell.kind !== "M" ? [q] : []);
      if (rows.length > 1) {
        grid.append(h("span", { class: "link", style: `grid-area:${rows[0] + 1}/${col + 2}/${rows.at(-1)! + 2}` }));
      }
    }
    column.forEach((cell, q) => {
      const gate = GATE_STYLE[cell?.kind ?? options.tool];
      const fixed = cell?.locked || guided;
      const action = cell?.locked ? "Fixed" : guided ? "" : cell ? "Remove" : "Place";
      const label = `${action} ${gate.name}, step ${col + 1}, line ${lineName(q)}`;
      grid.append(h(
        fixed ? "span" : "button",
        {
          class: `slot ${cell ? "filled" : "empty"}${cell?.kind === "C" ? " control" : ""}${inspect === col ? " inspected" : ""}`,
          style: `grid-area:${q + 1}/${col + 2};--gate:${gate.color}`,
          id: `cell-${col}-${q}`,
          title: label,
          "aria-label": label,
          role: fixed ? "img" : null,
          onclick: fixed ? null : () => options.onSlot(col, q),
        },
        cell ? gate.symbol : "+",
        cell?.locked ? icon("lock", 16) : null,
      ));
    });
  }
  for (let row = 0; labelled && row < circuit.qubits; row++) {
    const reading = lineReading(options.end.chanceOfOne(row));
    grid.append(h("span", {
      class: "reading", style: `grid-area:${row + 1}/1/auto/-1`,
      role: "img", "aria-label": `Line ${lineName(row)} ends at ${reading}`,
    }, reading));
  }
  return h("div", { class: "circuit-scroll" }, grid);
}
