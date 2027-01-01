import { h } from "./h";
import source from "./kettle.svg?raw";

/** Inline artwork so its outlines can follow the current theme. */
export function kettleArt(className = "mascot"): HTMLElement {
  const art = h("div", { class: className, "aria-hidden": "true" });
  art.innerHTML = source;
  return art;
}
