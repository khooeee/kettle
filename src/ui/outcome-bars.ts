import { basisLabel } from "../quantum/basis-label";
import type { DensityMatrix } from "../quantum/density-matrix";
import { h } from "./h";
import { icon } from "./icon";
import { phaseDial } from "./phase-dial";

interface Options {
  target: DensityMatrix | null;
  previous: DensityMatrix | null;
  showPhase: boolean;
  matchPhase: boolean;
  inspect: number | null;
  onEnd: () => void;
}

export function outcomeBars(state: DensityMatrix, options: Options): HTMLElement {
  const { target, inspect, matchPhase, showPhase } = options;
  const probs = state.probabilities();
  const amps = showPhase ? state.amplitudes() : null;
  const previousProbs = options.previous?.probabilities();
  const previousAmps = amps ? options.previous?.amplitudes() : null;
  const goal = target?.probabilities();
  const goalAmps = matchPhase ? target?.amplitudes() : null;
  const columns = `max-content minmax(32px, 1fr) max-content${amps ? " auto" : ""}${goal ? " auto" : ""}`;
  return h(
    "section",
    { class: "outcomes" },
    h("div", { class: "section-head" },
      h("h2", {}, inspect === null ? "Chances" : `After step ${inspect + 1}`),
      inspect !== null ? h("button", { id: "show-end", class: "quiet", onclick: options.onEnd }, "Show end", icon("next", 16)) : null,
    ),
    h(
      "div",
      { class: "bars", style: `grid-template-columns:${columns}` },
      h("span", { class: "result-heading" }, "Result"),
      h("span", {}, "Now"),
      amps ? h("span", {}, "Phase") : null,
      goal ? h("span", { class: "goal-heading" }, icon("target", 16), "Goal") : null,
      ...probs.flatMap((p, i) => [
        h("span", { class: "bit" }, basisLabel(i, state.qubits)),
        h("div", { class: "track" }, h("div", {
          class: "fill",
          style: `--from:${percent(previousProbs?.[i] ?? p)};width:${percent(p)}`,
        })),
        h("span", { class: "pct" }, percent(p)),
        amps ? phaseDial(amps[i], previousAmps?.[i]) : null,
        goal ? h("span", { class: "target" }, percent(goal[i]), goalAmps ? phaseDial(goalAmps[i]) : null) : null,
      ]),
    ),
    showPhase && !amps ? h("p", { class: "note" }, "Reading a qubit mixed the possible results. No single set of arrows describes them.") : null,
  );
}

function percent(p: number): string {
  return `${Math.round(p * 1000) / 10}%`;
}
