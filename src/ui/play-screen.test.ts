// @vitest-environment happy-dom
import { afterEach, expect, it } from "vitest";
import { ALL_LEVELS } from "../game/all-levels";
import { Progress } from "../game/progress";
import { sandboxBoard } from "../game/sandbox-board";
import { playScreen } from "./play-screen";
import { startRouter } from "./router";

afterEach(() => {
  document.body.replaceChildren();
  localStorage.clear();
});

function button(screen: HTMLElement, label: string): HTMLButtonElement {
  const match = Array.from(screen.querySelectorAll("button")).find((el) => (el.getAttribute("aria-label") ?? el.textContent) === label);
  if (!match) throw new Error(`Missing button ${label}`);
  return match;
}

const chances = (screen: HTMLElement) => Array.from(screen.querySelectorAll(".pct"), (el) => el.textContent);

it("starts with one move, saves the win, then resumes at the next unsolved puzzle", () => {
  const root = document.createElement("div");
  document.body.append(root);
  history.replaceState(null, "", "/");
  startRouter(root);
  expect(location.hash).toBe("#/level/1-1");
  expect(root.querySelectorAll("button")).toHaveLength(1);
  expect(root.querySelector(".dial, .stars, .shots, .chapter")).toBeNull();
  expect(chances(root)).toEqual(["100%", "0%"]);
  button(root, "Flip (X)").focus();
  button(root, "Flip (X)").click();
  expect(document.activeElement).toBe(button(root, "Flip (X)"));
  expect(chances(root)).toEqual(["0%", "100%"]);
  expect(root.querySelector(".primary")?.getAttribute("href")).toBe("#/level/1-2");
  expect(Progress.load().starsFor("1-1")).toBe(3);

  function visit(route: string) {
    history.replaceState(null, "", route);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }

  visit("#/puzzles");
  expect(root.querySelectorAll(".chapter[open]")).toHaveLength(1);
  expect(root.querySelector('a[href="#/level/1-3"]')).toBeNull();
  expect(root.querySelector('a[href="#/level/3-1"]')).not.toBeNull();
  visit("#/level/1-3");
  expect(root.querySelector(".menu")).not.toBeNull();
  visit("/");
  expect(location.hash).toBe("#/level/1-2");
  button(root, "Split (H)").click();
  expect(chances(root)).toEqual(["50%", "50%"]);
});

it("can undo a full guided circuit without removing the given gate", () => {
  const level = ALL_LEVELS[2];
  const screen = playScreen(level, level, Progress.load(null));
  button(screen, "Flip (X)").click();
  button(screen, "Flip (X)").click();
  expect(button(screen, "Split (H)").disabled).toBe(true);
  button(screen, "Undo").click();
  button(screen, "Undo").click();
  expect(screen.querySelectorAll(".slot")).toHaveLength(1);
  expect(screen.querySelector(".slot")?.textContent).toBe("H");
  button(screen, "Split (H)").click();
  expect(chances(screen)).toEqual(["100%", "0%"]);
});

it("shows both phase directions when equal odds alone cannot solve a puzzle", () => {
  const level = ALL_LEVELS.find((l) => l.id === "2-1")!;
  const screen = playScreen(level, level, Progress.load(null));
  screen.querySelector<HTMLButtonElement>(".slot.empty")!.click();
  expect(chances(screen)).toEqual(["50%", "50%"]);
  expect(screen.querySelector(".solved")).toBeNull();
  expect(screen.querySelector('.target [aria-label="Phase 180 degrees"]')).not.toBeNull();
});

it("measures the selected step, clearing previous counts when the view or circuit changes", () => {
  const screen = playScreen(sandboxBoard(1), null, Progress.load(null));
  screen.querySelector<HTMLButtonElement>(".slot.empty")!.click();
  screen.querySelector<HTMLButtonElement>(".slot.empty")!.click();
  button(screen, "Measure 100×").click();
  expect(screen.querySelector(".tally")?.textContent).toContain("0 × 100");
  button(screen, "1").click();
  expect(screen.querySelector(".tally")).toBeNull();
  expect(chances(screen)).toEqual(["50%", "50%"]);
  button(screen, "Measure once").click();
  expect(screen.querySelector(".tally")).not.toBeNull();
  button(screen, "Reset").click();
  expect(screen.querySelector(".tally")).toBeNull();
  expect(chances(screen)).toEqual(["100%", "0%"]);
});

it("keeps the four-qubit sandbox available with all gates and results", () => {
  const screen = playScreen(sandboxBoard(4), null, Progress.load(null));
  expect(screen.querySelectorAll(".gate-button")).toHaveLength(8);
  expect(screen.querySelectorAll(".wire")).toHaveLength(4);
  expect(chances(screen)).toHaveLength(16);
  expect(screen.querySelector(".target")).toBeNull();
});

it.each(ALL_LEVELS)("can solve $id with the visible controls", (level) => {
  const progress = Progress.load(null);
  const screen = playScreen(level, level, progress);
  for (const { kind, column, qubit } of level.solution) {
    screen.querySelectorAll<HTMLButtonElement>(".gate-button")[level.gates.indexOf(kind)].click();
    if (level.guided) continue;
    const slot = screen.querySelectorAll(".slot")[column * level.qubits + qubit];
    expect(slot).toBeInstanceOf(HTMLButtonElement);
    (slot as HTMLButtonElement).click();
  }
  expect(screen.querySelector(".solved")?.textContent).toContain(level.takeaway);
  expect(progress.starsFor(level.id)).toBe(3);
});
