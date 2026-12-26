import { basisLabel } from "../quantum/basis-label";
import { h } from "./h";
import { LINE_STYLE } from "./line-style";

/** A result such as 10, with each digit in the color of the line it comes from. */
export function resultDigits(index: number, qubits: number): HTMLElement {
  return h("span", { class: "digits" },
    ...Array.from(basisLabel(index, qubits), (digit, q) =>
      h("span", { class: "digit", style: `--wire:${LINE_STYLE[q].color}` }, digit)),
  );
}
