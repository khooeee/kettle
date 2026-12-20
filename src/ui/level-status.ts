import type { Level } from "../game/level";
import { nextLevel } from "../game/next-level";
import { starRating } from "../game/star-rating";
import type { GateKind } from "../quantum/gate-kind";
import type { Placement } from "../quantum/placement";
import { GATE_STYLE } from "./gate-style";
import { h } from "./h";
import { icon } from "./icon";
import { starText } from "./star-text";

export function levelStatus(level: Level, moves: Placement[], solved: boolean, tool: GateKind): HTMLElement {
  const used = moves.length;
  if (!solved) {
    const hint = level.guided
      ? guidance(level.guided, used, level.columns - level.locked.length)
      : level.hint?.(moves);
    return h("div", { class: "feedback", role: "status" },
      icon("bulb", 26),
      h("p", {}, hint ?? h("span", {}, h("strong", {}, GATE_STYLE[tool].name + ". "), GATE_STYLE[tool].about)),
    );
  }
  const par = level.solution.length;
  const stars = starRating(used, par);
  const next = nextLevel(level.id);
  return h(
    "div",
    { class: "feedback solved" },
    h("div", { role: "status" },
      h("h3", {}, "Solved! ", h("span", { class: "stars", "aria-label": `${stars} stars` }, starText(stars))),
      h("p", {}, level.takeaway),
      stars < 3 ? h("p", {}, `Try using ${par} ${par === 1 ? "gate" : "gates"} for three stars.`) : null,
    ),
    h("a", { class: "primary", href: next ? `#/level/${next.id}` : "#/puzzles" },
      next ? "Next puzzle" : "All puzzles", icon("next")),
  );
}

function guidance(guide: NonNullable<Level["guided"]>, used: number, limit: number): string {
  if (used === limit) return "Out of space? Undo your last move to try a different gate.";
  return used ? guide.retry : guide.hint;
}
