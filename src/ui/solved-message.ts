import type { Level } from "../game/level";
import { nextLevel } from "../game/next-level";
import { starRating } from "../game/star-rating";
import { h } from "./h";
import { icon } from "./icon";
import { starText } from "./star-text";

/** Replaces the lightbulb once the puzzle is solved, with room for measuring the result. */
export function solvedMessage(level: Level, used: number, shots: HTMLElement | null, assisted = false): HTMLElement {
  const par = level.solution.length;
  const stars = assisted ? 1 : starRating(used, par);
  const next = nextLevel(level.id);
  return h(
    "div",
    { class: "feedback solved" },
    h("div", {},
      h("div", { role: "status" },
        h("h3", {}, assisted ? "Solved with help! " : "Solved! ", h("span", { class: "stars", "aria-label": `${stars} stars` }, starText(stars))),
        h("p", {}, level.takeaway),
        assisted
          ? h("p", {}, "Try solving it yourself to earn more stars.")
          : stars < 3
            ? h("p", {}, `Try using ${par} ${par === 1 ? "gate" : "gates"} for three stars.`)
            : null,
      ),
      shots,
    ),
    h("a", { class: "primary", href: next ? `#/level/${next.id}` : "#/puzzles" },
      next ? "Next puzzle" : "All puzzles", icon("next")),
  );
}
