// @vitest-environment happy-dom
import { afterEach, expect, it } from "vitest";
import { ALL_LEVELS } from "../game/all-levels";
import { CHAPTERS } from "../game/chapters";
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
  expect(root.querySelectorAll("main .gate-button")).toHaveLength(1);
  expect(root.querySelector(".dial, .stars, .shots, .chapter")).toBeNull();
  expect(chances(root)).toEqual(["100%", "0%"]);
  button(root, "Flip (X)").focus();
  button(root, "Flip (X)").click();
  expect(document.activeElement).toBe(button(root, "Flip (X)"));
  expect(chances(root)).toEqual(["0%", "100%"]);
  expect(root.querySelector(".primary")?.getAttribute("href")).toBe("#/level/1-2");
  expect(Array.from(root.querySelector(".board")!.children, (el) => el.className)).toEqual(["editor", "outcomes", "feedback solved"]);
  expect(Progress.load().starsFor("1-1")).toBe(3);

  function visit(route: string) {
    history.replaceState(null, "", route);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }

  visit("#/puzzles");
  expect(root.querySelectorAll(".chapter")).toHaveLength(CHAPTERS.length);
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

it("teaches a phase flip by turning only the arrow for 1 while the odds stay equal", () => {
  const level = ALL_LEVELS.find((l) => l.id === "2-1")!;
  const screen = playScreen(level, level, Progress.load(null));
  const phases = () => Array.from(screen.querySelectorAll(".bars > .dial"), (el) => el.getAttribute("aria-label"));
  expect(screen.querySelector(".feedback")?.textContent).toContain("Phase flip is new.");
  expect(phases()).toEqual(["Phase 0 degrees", "No phase"]);
  button(screen, "Place Split, step 1, line 1").click();
  expect(phases()).toEqual(["Phase 0 degrees", "Phase 0 degrees"]);
  expect(screen.querySelector(".feedback")?.textContent).toContain("both arrows point right");
  expect(chances(screen)).toEqual(["50%", "50%"]);
  expect(screen.querySelector(".solved")).toBeNull();
  expect(screen.querySelector('.target [aria-label="Phase 180 degrees"]')).not.toBeNull();

  button(screen, "Phase flip (Z)").click();
  expect(screen.querySelector(".turning")).toBeNull();
  button(screen, "Place Phase flip, step 2, line 1").click();
  expect(phases()).toEqual(["Phase 0 degrees", "Phase 180 degrees"]);
  expect(chances(screen)).toEqual(["50%", "50%"]);
  expect(screen.querySelectorAll(".turning")).toHaveLength(1);
  expect(screen.querySelector(".turning")).toBe(screen.querySelectorAll(".bars > .dial")[1]);
  expect(screen.querySelector(".solved")?.textContent).toContain("right to left");
});

it("explains why Z before a split has no visible effect", () => {
  const level = ALL_LEVELS.find((l) => l.id === "2-1")!;
  const screen = playScreen(level, level, Progress.load(null));
  button(screen, "Phase flip (Z)").click();
  button(screen, "Place Phase flip, step 1, line 1").click();
  expect(screen.querySelector(".feedback")?.textContent).toContain("0% chance");
  expect(chances(screen)).toEqual(["100%", "0%"]);
  expect(screen.querySelector(".turning")).toBeNull();
  expect(screen.querySelector(".solved")).toBeNull();
});

it("lets the player build all three steps and rewards the right order", () => {
  const level = ALL_LEVELS.find((l) => l.id === "2-2")!;
  const progress = Progress.load(null);
  const screen = playScreen(level, level, progress);
  expect(screen.querySelectorAll("button.slot.empty")).toHaveLength(3);
  button(screen, "Place Split, step 1, line 1").click();
  button(screen, "Place Split, step 2, line 1").click();
  button(screen, "Phase flip (Z)").click();
  button(screen, "Place Phase flip, step 3, line 1").click();
  expect(chances(screen)).toEqual(["100%", "0%"]);
  expect(screen.querySelector(".feedback")?.textContent).toContain("undid each other");
  expect(progress.starsFor(level.id)).toBe(0);

  button(screen, "Remove Phase flip, step 3, line 1").click();
  button(screen, "Remove Split, step 2, line 1").click();
  button(screen, "Place Phase flip, step 2, line 1").click();
  expect(chances(screen)).toEqual(["50%", "50%"]);
  expect(screen.querySelector(".solved")).toBeNull();
  button(screen, "Split (H)").click();
  button(screen, "Place Split, step 3, line 1").click();
  expect(chances(screen)).toEqual(["0%", "100%"]);
  expect(progress.starsFor(level.id)).toBe(3);
});

it("shows the phase after each step in the sandbox", () => {
  const screen = playScreen(sandboxBoard(1), null, Progress.load(null));
  button(screen, "Place Split, step 1, line 1").click();
  button(screen, "Place Split, step 3, line 1").click();
  button(screen, "Phase flip (Z)").click();
  button(screen, "Place Phase flip, step 2, line 1").click();
  expect(chances(screen)).toEqual(["0%", "100%"]);
  button(screen, "1").click();
  expect(chances(screen)).toEqual(["50%", "50%"]);
  button(screen, "2").click();
  expect(chances(screen)).toEqual(["50%", "50%"]);
  expect(screen.querySelector(".turning")?.getAttribute("aria-label")).toBe("Phase 180 degrees");
  button(screen, "Measure and explore").click();
  expect(screen.querySelector(".shots")).toBeNull();
  expect(chances(screen)).toEqual(["0%", "100%"]);
});

it("lets the player measure from the solved message, starting over when the circuit changes", () => {
  const level = ALL_LEVELS.find((l) => l.id === "1-2")!;
  const screen = playScreen(level, level, Progress.load(null));
  document.body.append(screen);
  expect(screen.querySelector(".shots")).toBeNull();
  button(screen, "Split (H)").click();
  button(screen, "Measure once").focus();
  button(screen, "Measure once").click();
  expect(document.activeElement).toBe(button(screen, "Measure once"));
  button(screen, "Measure 100×").click();
  expect(screen.querySelector(".solved .tally")?.textContent).toMatch(/Last result was [01]\./);
  expect(chances(screen)).toEqual(["50%", "50%"]);
  button(screen, "Undo").click();
  expect(screen.querySelector(".shots")).toBeNull();
  button(screen, "Split (H)").click();
  expect(screen.querySelector(".tally")).toBeNull();
});

it("matches each line to its digit and shows what the line gives on its own", () => {
  const open = (id: string) => {
    const level = ALL_LEVELS.find((l) => l.id === id)!;
    return playScreen(level, level, Progress.load(null));
  };
  const text = (screen: HTMLElement, selector: string) => Array.from(screen.querySelectorAll(selector), (el) => el.textContent);
  const colors = (screen: HTMLElement, selector: string) => Array.from(screen.querySelectorAll(selector), (el) => el.getAttribute("style"));

  const screen = open("1-5");
  expect(text(screen, ".wire .line-label")).toEqual(["A", "B"]);
  expect(text(screen, ".bars .line-label")).toEqual(["A", "B"]);
  expect(text(screen, ".bars .digits").slice(1)).toEqual(["00", "01", "10", "11"]);
  expect(colors(screen, ".digits:nth-of-type(1) .line-label")).toEqual(colors(screen, ".wire .line-label"));
  expect(colors(screen, ".digit").slice(0, 2)).toEqual(colors(screen, ".wire .line-label"));
  expect(text(screen, ".reading")).toEqual(["0", "0"]);
  button(screen, "Place Flip, step 1, line A").click();
  button(screen, "Split (H)").click();
  button(screen, "Place Split, step 1, line B").click();
  expect(text(screen, ".reading")).toEqual(["1", "50/50"]);

  const bell = open("3-1");
  button(bell, "Place Control, step 2, line A").click();
  button(bell, "Flip (X)").click();
  button(bell, "Place Flip, step 2, line B").click();
  expect(text(bell, ".reading")).toEqual(["50/50", "50/50"]);
  expect(chances(bell)).toEqual(["50%", "0%", "0%", "50%"]);

  expect(open("2-1").querySelector(".line-label, .digit, .reading")).toBeNull();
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
  expect(screen.querySelector("#explore")).toBeNull();
  expect(screen.querySelectorAll(".solved .shots")).toHaveLength(level.id === "1-2" ? 1 : 0);
});

it.each(ALL_LEVELS)("can solve $id with the Solve button", (level) => {
  const progress = Progress.load(null);
  const screen = playScreen(level, level, progress);
  button(screen, "Solve").click();
  expect(screen.querySelector(".solved")?.textContent).toContain("Solved with help!");
  expect(screen.querySelector(".solved")?.textContent).toContain(level.takeaway);
  expect(progress.starsFor(level.id)).toBe(1);
});
