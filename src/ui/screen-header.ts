import { ALL_LEVELS } from "../game/all-levels";
import type { Level } from "../game/level";
import { h } from "./h";
import { kettleArt } from "./kettle-art";

export function screenHeader(level: Level | null, qubits: number): HTMLElement {
  if (!level) {
    return h(
      "header",
      { class: "intro sandbox-intro" },
      h("div", {},
        h("h1", {}, "Sandbox"),
        h("p", { class: "lesson" }, "Build your own circuit. Each line starts at 0 and runs from left to right."),
      ),
      h("div", { class: "sizes" },
        "Qubits",
        ...[1, 2, 3, 4].map((n) =>
          h("a", { href: `#/sandbox/${n}`, "aria-current": n === qubits ? "page" : null }, n),
        ),
      ),
    );
  }

  return h(
    "header",
    { class: "intro" },
    h("div", {},
      h("p", { class: "eyebrow" }, `Puzzle ${ALL_LEVELS.indexOf(level) + 1} of ${ALL_LEVELS.length}`),
      h("h1", {}, level.goal),
      h("p", { class: "lesson" }, level.lesson),
    ),
    kettleArt(),
  );
}
