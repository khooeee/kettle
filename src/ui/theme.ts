import { h } from "./h";
import { icon } from "./icon";

const KEY = "kettle.theme.v1";
type Theme = "light" | "dark";

/** Applies the saved theme, or the device setting on the first visit. */
export function initTheme(): void {
  const saved = readTheme();
  apply(saved ?? (systemDark() ? "dark" : "light"));
}

/** A top-bar switch that remembers the player's choice. */
export function themeToggle(): HTMLButtonElement {
  if (!document.documentElement.dataset.theme) initTheme();
  const button = h("button", { class: "theme-toggle" });
  const render = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    button.setAttribute("aria-label", label);
    button.title = label;
    button.replaceChildren(
      icon(dark ? "sun" : "moon", 18),
      h("span", { class: "nav-extra" }, dark ? "Light" : "Dark"),
    );
  };
  button.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // The switch still works when browser storage is unavailable.
    }
    apply(next);
    render();
  });
  render();
  return button;
}

function apply(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
}

function readTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

function systemDark(): boolean {
  try {
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  } catch {
    return false;
  }
}
