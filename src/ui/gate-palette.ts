import type { GateKind } from "../quantum/gate-kind";
import { GATE_STYLE } from "./gate-style";
import { h } from "./h";

/** The gates on offer. The selected one is placed when you click an empty slot. */
export function gatePalette(gates: GateKind[], selected: GateKind, onSelect: (kind: GateKind) => void): HTMLElement {
  const about = GATE_STYLE[selected];
  return h(
    "section",
    { class: "palette" },
    h(
      "div",
      { class: "palette-gates" },
      ...gates.map((kind) =>
        h(
          "button",
          {
            class: `gate-button${kind === selected ? " selected" : ""}`,
            style: `--gate:${GATE_STYLE[kind].color}`,
            title: GATE_STYLE[kind].about,
            onclick: () => onSelect(kind),
          },
          h("span", { class: "chip" }, GATE_STYLE[kind].symbol),
          GATE_STYLE[kind].name,
        ),
      ),
    ),
    h("p", { class: "gate-about" }, h("strong", {}, `${about.name}: `), about.about),
    h("p", { class: "hint" }, "Click an empty slot to place it. Click a placed gate to remove it."),
  );
}
