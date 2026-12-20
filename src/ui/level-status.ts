import type { Level } from "../game/level";
import { nextLevel } from "../game/next-level";
import { starRating } from "../game/star-rating";
import { h } from "./h";
import { starText } from "./star-text";

/** Gate count against par, and the win banner with a link onward. */
export function levelStatus(level: Level, gatesUsed: number, solved: boolean): HTMLElement {
  const par = level.solution.length;
  const stars = starRating(gatesUsed, par);
  const next = nextLevel(level.id);
  return h(
    "section",
    { class: `status${solved ? " solved" : ""}` },
    h("p", { class: "count" }, `Gates used: ${gatesUsed} · Par: ${par}`),
    solved
      ? h(
          "p",
          { class: "win" },
          h("span", { class: "stars" }, starText(stars)),
          stars < 3 ? ` Solved! Can you do it in ${par}?` : " Solved!",
        )
      : h(
          "p",
          { class: "hint" },
          level.matchPhase ? "Match the dashed bars and the faint arrows." : "Match the dashed bars.",
        ),
    solved
      ? h("a", { class: "button primary", href: next ? `#/level/${next.id}` : "#/" }, next ? `Next: ${next.title} →` : "All levels done →")
      : null,
  );
}
