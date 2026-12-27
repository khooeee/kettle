import { h } from "./h";
import { icon } from "./icon";
import { phaseDial } from "./phase-dial";
import { wave } from "./wave";

const RIGHT = { re: 1, im: 0 };
const LEFT = { re: -1, im: 0 };
const PART = 10;

/** Explains what a phase is, using waves that add up or cancel out. */
export function phasePrimer(open: boolean): HTMLElement {
  return h(
    "details",
    { class: "primer", open },
    h("summary", {}, "What’s a phase?", icon("down")),
    h("p", {}, "Each result has a chance and a phase. The bar shows its chance. The arrow shows its phase, which works like the timing of a wave."),
    h("p", {}, "When two paths lead to the same result, their phases decide what happens:"),
    h("div", { class: "primer-pair" },
      h("figure", {},
        h("div", { class: "wave-sum", role: "img", "aria-label": "Two waves in step make a bigger wave" },
          phaseDial(RIGHT), wave(PART, "part"), "+", phaseDial(RIGHT), wave(PART, "part"), "=", wave(2 * PART, "total")),
        h("figcaption", {}, h("strong", {}, "Same direction: "), "the waves rise together, so they add up."),
      ),
      h("figure", {},
        h("div", { class: "wave-sum", role: "img", "aria-label": "Two opposite waves make a flat line" },
          phaseDial(RIGHT), wave(PART, "part"), "+", phaseDial(LEFT), wave(-PART, "part"), "=", wave(0, "total")),
        h("figcaption", {}, h("strong", {}, "Opposite directions: "), "one rises as the other falls, so they cancel out."),
      ),
    ),
    h("p", {}, "Measuring shows only the chances, so you can’t see a phase directly. You notice it when a later gate brings paths together."),
  );
}
