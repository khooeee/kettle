import type { Chapter } from "../game/chapter";
import { CHAPTERS } from "../game/chapters";
import { isUnlocked } from "../game/is-unlocked";
import type { Progress } from "../game/progress";
import { h } from "./h";
import { starText } from "./star-text";

/** The home screen: every chapter with its levels and stars, plus the sandbox. */
export function levelSelectScreen(progress: Progress): HTMLElement {
  return h(
    "main",
    { class: "menu" },
    h(
      "header",
      { class: "menu-header" },
      h("h1", {}, "Kettle"),
      h("p", {}, "A tiny quantum circuit puzzle game. Place gates, watch the odds change, match the target."),
    ),
    ...CHAPTERS.map((chapter, i) => chapterSection(chapter, i + 1, progress)),
    h(
      "section",
      { class: "chapter" },
      h("h2", {}, "Sandbox"),
      h("p", { class: "blurb" }, "Up to four qubits, every gate, no goal."),
      h("div", { class: "tiles" }, h("a", { class: "tile", href: "#/sandbox/2" }, h("span", { class: "tile-title" }, "Open sandbox"))),
    ),
  );
}

function chapterSection(chapter: Chapter, number: number, progress: Progress): HTMLElement {
  return h(
    "section",
    { class: "chapter" },
    h("h2", {}, `${number}. ${chapter.title}`),
    h("p", { class: "blurb" }, chapter.blurb),
    h(
      "div",
      { class: "tiles" },
      ...chapter.levels.map((level) => {
        const open = isUnlocked(level.id, progress);
        const stars = progress.starsFor(level.id);
        return h(
          open ? "a" : "span",
          { class: `tile${open ? "" : " closed"}${stars ? " done" : ""}`, href: open ? `#/level/${level.id}` : null },
          h("span", { class: "tile-id" }, level.id),
          h("span", { class: "tile-title" }, level.title),
          h("span", { class: "tile-stars" }, open ? starText(stars) : "Locked"),
        );
      }),
    ),
  );
}
