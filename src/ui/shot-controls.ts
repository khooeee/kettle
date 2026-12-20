import { basisLabel } from "../quantum/basis-label";
import { h } from "./h";

export interface ShotControlsOptions {
  qubits: number;
  lastShot: number | null;
  onShoot: (times: number) => void;
  onClear: () => void;
}

/** Buttons to measure the whole circuit for real: each shot lands on one outcome at random. */
export function shotControls({ qubits, lastShot, onShoot, onClear }: ShotControlsOptions): HTMLElement {
  return h(
    "section",
    { class: "shot-controls" },
    h("button", { class: "button", onclick: () => onShoot(1) }, "Measure once"),
    h("button", { class: "button", onclick: () => onShoot(100) }, "Measure 100×"),
    lastShot !== null ? h("button", { class: "button quiet", onclick: onClear }, "Clear tally") : null,
    h(
      "span",
      { class: "last-shot" },
      lastShot === null ? "Each measurement gives one outcome at random." : `Last result: ${basisLabel(lastShot, qubits)}`,
    ),
  );
}
