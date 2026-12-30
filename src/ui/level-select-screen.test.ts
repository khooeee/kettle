// @vitest-environment happy-dom
import { afterEach, expect, it } from "vitest";
import { ALL_LEVELS } from "../game/all-levels";
import { Progress } from "../game/progress";
import { levelSelectScreen } from "./level-select-screen";

afterEach(() => {
  document.body.replaceChildren();
  localStorage.clear();
});

function button(label: string): HTMLButtonElement {
  const match = Array.from(document.querySelectorAll("button")).find((el) => el.textContent === label);
  if (!match) throw new Error(`Missing button ${label}`);
  return match;
}

it("lists every puzzle without anything to open or close", () => {
  document.body.append(levelSelectScreen(Progress.load()));
  expect(document.querySelectorAll(".puzzle")).toHaveLength(ALL_LEVELS.length);
  expect(document.querySelector("details, button")).toBeNull();
});

it("hides the reset until there is something to erase", () => {
  document.body.append(levelSelectScreen(Progress.load()));
  expect(document.querySelector(".reset-progress")).toBeNull();
});

it("erases stars only after the player confirms", () => {
  const progress = Progress.load();
  progress.record("1-1", 3);
  document.body.append(levelSelectScreen(progress));
  const question = document.querySelector<HTMLElement>(".reset-progress .actions")!;
  expect(question.hidden).toBe(true);

  button("Reset progress").click();
  expect(question.hidden).toBe(false);
  expect(document.activeElement).toBe(button("Cancel"));
  button("Cancel").click();
  expect(question.hidden).toBe(true);
  expect(document.activeElement).toBe(button("Reset progress"));
  expect(Progress.load().starsFor("1-1")).toBe(3);

  button("Reset progress").click();
  button("Erase stars").click();
  expect(Progress.load().starsFor("1-1")).toBe(0);
  expect(document.querySelectorAll("main")).toHaveLength(1);
  expect(document.querySelector(".stars, .reset-progress")).toBeNull();
  expect(document.querySelector('a[href="#/level/1-2"]')).toBeNull();
  expect(document.activeElement?.getAttribute("href")).toBe("#/level/1-1");
});
