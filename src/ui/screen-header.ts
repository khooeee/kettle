import type { Level } from "../game/level";
import { h } from "./h";

const SANDBOX_SIZES = [1, 2, 3, 4];

/** Title, lesson and goal for a level, or the qubit picker for the sandbox. */
export function screenHeader(level: Level | null, qubits: number): HTMLElement {
  const back = h("a", { class: "back", href: "#/" }, "← Levels");
  if (!level) {
    return h(
      "header",
      { class: "screen-header" },
      back,
      h("h1", {}, "Sandbox"),
      h("p", { class: "lesson" }, "Every gate, no goal. Click a step number to see the state partway through."),
      h(
        "p",
        { class: "sizes" },
        "Qubits: ",
        ...SANDBOX_SIZES.map((n) =>
          h("a", { class: `size${n === qubits ? " active" : ""}`, href: `#/sandbox/${n}` }, String(n)),
        ),
      ),
    );
  }
  return h(
    "header",
    { class: "screen-header" },
    back,
    h("h1", {}, h("span", { class: "level-id" }, level.id), level.title),
    h("p", { class: "lesson" }, level.lesson),
    h("p", { class: "goal" }, h("strong", {}, "Goal: "), level.goal),
  );
}
