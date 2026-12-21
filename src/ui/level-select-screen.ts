import type { Chapter } from "../game/chapter";
import { CHAPTERS } from "../game/chapters";
import { isUnlocked } from "../game/is-unlocked";
import type { Progress } from "../game/progress";
import { h } from "./h";
import { icon } from "./icon";
import { resetProgress } from "./reset-progress";
import { starText } from "./star-text";

export function levelSelectScreen(progress: Progress): HTMLElement {
  const current = CHAPTERS.find((chapter) => chapter.levels.some((level) => !progress.starsFor(level.id)));
  const screen = h(
    "main",
    { class: "menu" },
    h("h1", {}, "Puzzles"),
    h("p", { class: "lesson" }, current
      ? "Start with Flip and Split or try the first puzzle in any chapter."
      : "You solved every puzzle! Try using fewer gates to earn more stars."),
    ...CHAPTERS.map((chapter, i) => chapterSection(chapter, i + 1, progress, chapter === current)),
    progress.hasStars() && resetProgress(startOver),
  );

  function startOver(): void {
    progress.reset();
    const fresh = levelSelectScreen(progress);
    screen.replaceWith(fresh);
    fresh.querySelector<HTMLElement>("a.puzzle")?.focus();
    window.scrollTo(0, 0);
  }

  return screen;
}

function chapterSection(chapter: Chapter, number: number, progress: Progress, open: boolean): HTMLElement {
  const count = chapter.levels.filter((level) => progress.starsFor(level.id)).length;
  return h(
    "details",
    { class: "chapter", open },
    h("summary", {},
      h("span", { class: "chapter-no" }, number),
      h("span", { class: "chapter-name" }, chapter.title),
      h("span", { class: "chapter-count" }, `${count} / ${chapter.levels.length}`),
      icon("down"),
    ),
    h("p", { class: "blurb" }, chapter.blurb),
    ...chapter.levels.map((level) => {
      const unlocked = isUnlocked(level.id, progress);
      const stars = progress.starsFor(level.id);
      return h(
        unlocked ? "a" : "div",
        { class: "puzzle", href: unlocked ? `#/level/${level.id}` : null },
        level.goal,
        stars ? h("span", { class: "stars", "aria-label": `${stars} stars` }, starText(stars))
          : unlocked ? icon("next") : h("span", { "aria-label": "Locked", role: "img" }, icon("lock", 17)),
      );
    }),
  );
}
