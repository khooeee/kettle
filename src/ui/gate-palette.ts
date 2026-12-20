import type { GateKind } from "../quantum/gate-kind";
import { GATE_STYLE } from "./gate-style";
import { h } from "./h";

/** In guided puzzles a button plays the move. On the grid it picks a tool. */
export function gatePalette(
  gates: GateKind[],
  selected: GateKind | null,
  onSelect: (kind: GateKind) => void,
  full: boolean,
): HTMLElement {
  return h(
    "div",
    { class: selected ? "palette" : "palette guided" },
    ...gates.map((kind) => {
      const gate = GATE_STYLE[kind];
      return h(
        "button",
        {
          class: "gate-button", id: `gate-${kind}`,
          style: `--gate:${gate.color}`,
          title: gate.about,
          "aria-label": `${gate.name} (${gate.symbol})`,
          disabled: full,
          "aria-pressed": selected ? String(kind === selected) : null,
          onclick: () => onSelect(kind),
        },
        h("span", { class: "chip" }, gate.symbol),
        gate.name,
      );
    }),
  );
}
