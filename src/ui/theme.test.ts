// @vitest-environment happy-dom
import { afterEach, expect, it } from "vitest";
import { initTheme, themeToggle } from "./theme";

afterEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
  document.body.replaceChildren();
});

it("switches themes and remembers the choice", () => {
  initTheme();
  document.body.append(themeToggle());
  const toggle = document.querySelector<HTMLButtonElement>(".theme-toggle")!;
  const initial = document.documentElement.dataset.theme;
  const next = initial === "dark" ? "light" : "dark";

  toggle.click();
  expect(document.documentElement.dataset.theme).toBe(next);
  expect(localStorage.getItem("kettle.theme.v1")).toBe(next);
  expect(toggle.getAttribute("aria-label")).toBe(next === "dark" ? "Switch to light mode" : "Switch to dark mode");

  initTheme();
  expect(document.documentElement.dataset.theme).toBe(next);
});

it("loads a saved theme", () => {
  localStorage.setItem("kettle.theme.v1", "dark");
  initTheme();
  expect(document.documentElement.dataset.theme).toBe("dark");
});
