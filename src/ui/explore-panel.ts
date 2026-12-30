import { h } from "./h";
import { icon } from "./icon";

interface Options {
  open: boolean;
  onToggle: () => void;
  shots: HTMLElement;
  steps: number;
  inspect: number | null;
  onView: (step: number | null) => void;
}

/** The Sandbox's tools for measuring a circuit and looking at it step by step. */
export function explorePanel({ open, onToggle, shots, steps, inspect, onView }: Options): HTMLElement {
  return h("div", { class: "tools" },
    h("button", { id: "explore", class: "disclosure", "aria-expanded": String(open), onclick: onToggle },
      "Measure and explore", icon("down", 18)),
    open && h("div", { class: "experiments" },
      h("p", {}, "Each run gives one result. Run it many times to compare your counts with the chances above."),
      shots,
      h("div", { class: "actions" },
        "View after step",
        ...Array.from({ length: steps - 1 }, (_, i) =>
          h("button", { id: `step-${i}`, "aria-pressed": String(inspect === i), onclick: () => onView(i) }, i + 1)),
        h("button", { id: "end", "aria-pressed": String(inspect === null), onclick: () => onView(null) }, "End"),
      ),
      h("p", { class: "note" }, "The arrows show phase. Their directions affect how the chances change when another gate combines paths."),
    ),
  );
}
