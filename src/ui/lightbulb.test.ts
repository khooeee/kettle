// @vitest-environment happy-dom
import { afterEach, expect, it } from "vitest";
import { ALL_LEVELS } from "../game/all-levels";
import { Progress } from "../game/progress";
import { playScreen } from "./play-screen";

afterEach(() => document.body.replaceChildren());

function open(id: string, solved: string[] = ["1-4"]) {
  const progress = Progress.load(null);
  solved.forEach((level) => progress.record(level, 3));
  const level = ALL_LEVELS.find((l) => l.id === id)!;
  const screen = playScreen(level, level, progress);
  document.body.replaceChildren(screen);
  return {
    screen,
    messages: () => Array.from(screen.querySelectorAll(".message p"), (el) => el.textContent),
    click: (label: string) => {
      const button = Array.from(screen.querySelectorAll("button")).find((el) => (el.getAttribute("aria-label") ?? el.textContent) === label);
      if (!button) throw new Error(`Missing button ${label}`);
      button.click();
    },
  };
}

it("shows exactly one message and no other notes at the start of every puzzle", () => {
  for (const { id } of ALL_LEVELS) {
    const { screen, messages } = open(id);
    expect(messages(), id).toHaveLength(1);
    expect(screen.querySelector(".note"), id).toBeNull();
  }
});

it("introduces a new gate by its real name until the first move", () => {
  const { screen, messages, click } = open("1-2");
  expect(messages()).toEqual(["Split is new. Its real name is the Hadamard gate, or H gate for short. Press it to see what it does."]);
  click("Flip (X)");
  expect(messages()).toEqual(["Flip swaps 0 and 1. Try Split to give both a chance."]);
  click("Undo");
  expect(messages()[0]).toContain("Split is new.");
  click("Split (H)");
  expect(screen.querySelector(".message")).toBeNull();
  expect(screen.querySelector(".solved")?.textContent).toContain("Hadamard gate");
  expect(open("1-3").messages()[0]).not.toContain("is new");
});

it("explains how to place a gate until the player has solved a puzzle that way", () => {
  const first = open("1-4", ["1-1", "1-2", "1-3"]);
  expect(first.messages()).toEqual(["Pick a gate, then tap a + to place it. Tap it again to remove it."]);
  first.click("Place Flip, step 1, line A");
  expect(first.messages()).toEqual(["Line A gives the first digit of each result. Line B gives the second."]);
  expect(open("1-5").messages()[0]).not.toContain("tap a +");
  // A player who skips ahead still learns how to place gates.
  expect(open("3-1", []).messages()).toEqual([
    expect.stringContaining("CNOT gate"),
    expect.stringContaining("tap a +"),
  ]);
});

it("walks through the first controlled flip", () => {
  const { screen, messages, click } = open("3-1");
  click("Place Control, step 2, line A");
  expect(messages()[0]).toContain("Now pick Flip");
  click("Flip (X)");
  click("Place Flip, step 3, line B");
  expect(messages()[0]).toContain("directly below the dot");
  click("Remove Flip, step 3, line B");
  click("Place Flip, step 2, line B");
  expect(screen.querySelector(".solved")).not.toBeNull();
});

it("explains phase above the board in its first puzzle and beside the lightbulb afterwards", () => {
  const first = open("2-1");
  const primer = first.screen.querySelector<HTMLDetailsElement>(".primer")!;
  expect(primer.open).toBe(true);
  expect(primer.textContent).toContain("cancel out");
  expect(first.screen.querySelector("#phase-help")).toBeNull();
  primer.open = false;
  first.click("Place Split, step 1, line 1");
  expect(primer.open).toBe(false);

  for (const id of ["2-2", "2-3", "2-4", "2-5", "3-3"]) {
    const { screen, click } = open(id);
    expect(Array.from(screen.querySelectorAll(".help > button"), (el) => el.id)).toEqual(["phase-help", "solve"]);
    expect(screen.querySelector(".primer, .phase-explanation")).toBeNull();
    screen.querySelector<HTMLElement>("#phase-help")!.focus();
    click("What’s a phase?");
    expect(screen.querySelector(".help .phase-explanation")?.textContent).toContain("cancel out");
    expect(document.activeElement?.id).toBe("phase-help");
    click("What’s a phase?");
    expect(screen.querySelector(".phase-explanation")).toBeNull();
  }
  expect(open("3-1").screen.querySelector("#phase-help")).toBeNull();
});
