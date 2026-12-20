import type { Circuit } from "../quantum/circuit";
import type { GateKind } from "../quantum/gate-kind";
import { GATE_STYLE } from "./gate-style";
import { h } from "./h";
import { icon } from "./icon";

interface Options {
  guided: boolean;
  steps: number;
  tool: GateKind;
  inspect: number | null;
  onSlot: (column: number, qubit: number) => void;
}

export function circuitView(circuit: Circuit, options: Options): HTMLElement {
  const { guided, inspect } = options;
  const count = options.steps;
  const grid = h("div", {
    class: "circuit",
    style: `--columns:${Math.max(1, count)};--wires:${circuit.qubits}`,
    role: "group",
    "aria-label": "Circuit from left to right",
  });
  for (let row = 0; row < circuit.qubits; row++) {
    grid.append(h("div", { class: "wire", style: `grid-row:${row + 1}` },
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
      const label = `${action} ${gate.name}, step ${col + 1}, line ${q + 1}`;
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
  return h("div", { class: "circuit-scroll" }, grid);
}
