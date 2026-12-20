import { basisLabel } from "../quantum/basis-label";
import { h } from "./h";

interface Options {
  qubits: number;
  tally: number[];
  lastShot: number | null;
  onShoot: (times: number) => void;
  onClear: () => void;
}

export function shotControls({ qubits, tally, lastShot, onShoot, onClear }: Options): HTMLElement {
  return h(
    "section",
    { class: "shots" },
    h("p", {}, "Each run gives one result. Run it many times to compare your counts with the chances above."),
    h("div", { class: "actions" },
      h("button", { id: "once", onclick: () => onShoot(1) }, "Measure once"),
      h("button", { id: "hundred", onclick: () => onShoot(100) }, "Measure 100×"),
      lastShot !== null ? h("button", { id: "clear-tally", class: "quiet", onclick: onClear }, "Clear tally") : null,
    ),
    lastShot !== null ? h("div", { class: "tally", role: "status" },
      h("strong", {}, `Last result was ${basisLabel(lastShot, qubits)}.`),
      ...tally.flatMap((n, i) => n ? [h("span", {}, `${basisLabel(i, qubits)} × ${n}`)] : []),
    ) : null,
  );
}
