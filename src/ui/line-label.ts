import { h } from "./h";
import { LINE_STYLE } from "./line-style";

/** The colored letter badge for one circuit line. */
export function lineLabel(qubit: number): HTMLElement {
  const { name, color } = LINE_STYLE[qubit];
  return h("span", { class: "line-label", style: `--wire:${color}` }, name);
}
