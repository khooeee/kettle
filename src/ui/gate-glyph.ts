import type { Cell } from "../quantum/circuit";
import { GATE_STYLE } from "./gate-style";
import { s } from "./s";

const GATE = 38;

/** Draws one gate centred on (x, y). An X in a step with a control is drawn as ⊕, the usual symbol. */
export function gateGlyph(cell: Cell, x: number, y: number, controlled: boolean): SVGGElement {
  const { color, symbol } = GATE_STYLE[cell.kind];
  const g = s("g", { class: `gate${cell.locked ? " locked" : ""}` });
  if (cell.kind === "C") {
    g.append(s("circle", { cx: x, cy: y, r: 7, fill: color }));
  } else if (cell.kind === "X" && controlled) {
    g.append(
      s("circle", { cx: x, cy: y, r: 15, fill: "#fff", stroke: color, "stroke-width": 2.5 }),
      s("line", { x1: x - 15, y1: y, x2: x + 15, y2: y, stroke: color, "stroke-width": 2.5 }),
      s("line", { x1: x, y1: y - 15, x2: x, y2: y + 15, stroke: color, "stroke-width": 2.5 }),
    );
  } else if (cell.kind === "M") {
    g.append(
      box(x, y, color),
      s("path", { d: `M ${x - 11} ${y + 6} A 12 12 0 0 1 ${x + 11} ${y + 6}`, fill: "none", stroke: "#fff", "stroke-width": 2 }),
      s("line", { x1: x, y1: y + 7, x2: x + 8, y2: y - 8, stroke: "#fff", "stroke-width": 2 }),
    );
  } else {
    g.append(box(x, y, color), s("text", { x, y: y + 6, class: "gate-letter" }, symbol));
  }
  return g;
}

function box(x: number, y: number, color: string): SVGRectElement {
  return s("rect", { x: x - GATE / 2, y: y - GATE / 2, width: GATE, height: GATE, rx: 7, fill: color });
}
