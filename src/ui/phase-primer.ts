import { h } from "./h";
import { icon } from "./icon";
import { phaseExplanation } from "./phase-explanation";

/** The phase explanation as an open panel, for the puzzle where phase is the lesson. */
export function phasePrimer(): HTMLElement {
  return h(
    "details",
    { class: "primer", open: true },
    h("summary", {}, "What’s a phase?", icon("down")),
    phaseExplanation(),
  );
}
