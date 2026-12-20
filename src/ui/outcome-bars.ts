import { basisLabel } from "../quantum/basis-label";
import type { Complex } from "../quantum/complex";
import type { DensityMatrix } from "../quantum/density-matrix";
import { h } from "./h";
import { phaseDial } from "./phase-dial";

export interface OutcomeBarsOptions {
  caption: string;
  target: DensityMatrix | null;
  showTargetPhase: boolean;
  solved: boolean;
  shots: number[];
}

/** One bar per outcome showing its chance, with a phase dial below and the target as a dashed outline. */
export function outcomeBars(state: DensityMatrix, options: OutcomeBarsOptions): HTMLElement {
  const probs = state.probabilities();
  const amps = state.amplitudes();
  const targetProbs = options.target?.probabilities() ?? null;
  const targetAmps = options.showTargetPhase ? (options.target?.amplitudes() ?? null) : null;
  const scale = longest(amps);
  const targetScale = longest(targetAmps);

  const columns = probs.map((p, i) =>
    h(
      "div",
      { class: "outcome" },
      h("div", { class: "pct" }, percent(p)),
      h(
        "div",
        { class: "track" },
        targetProbs ? h("div", { class: "target", style: `height:${targetProbs[i] * 100}%` }) : null,
        h("div", { class: "fill", style: `height:${p * 100}%` }),
      ),
      h("div", { class: "label" }, basisLabel(i, state.qubits)),
      phaseDial({ amplitude: amps?.[i] ?? null, scale, target: targetAmps?.[i], targetScale }),
      h("div", { class: "shots" }, options.shots[i] ? `×${options.shots[i]}` : ""),
    ),
  );

  return h(
    "section",
    { class: `outcomes${options.solved ? " solved" : ""}` },
    h("p", { class: "caption" }, options.caption),
    h("div", { class: "bars" }, ...columns),
    h(
      "p",
      { class: "note" },
      amps
        ? "Bars: chance of each outcome. Arrows: amplitude, with phase as direction."
        : "Mixed state: a measurement erased the phase, so there are no arrows to show.",
    ),
  );
}

function longest(amps: Complex[] | null): number {
  return amps ? Math.max(...amps.map((a) => Math.hypot(a.re, a.im))) : 1;
}

function percent(p: number): string {
  return `${Math.round(p * 1000) / 10}%`;
}
