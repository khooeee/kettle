import { h } from "./h";
import { icon } from "./icon";
import { s } from "./s";
import { themeToggle } from "./theme";
import { whyKettle } from "./why-kettle";

export function navigation(): HTMLElement {
  const nav = h(
    "nav",
    { class: "nav", "aria-label": "Main" },
    h(
      "a", { href: "#/", class: "brand" },
      s("svg", { width: 38, height: 38, viewBox: "0 0 40 40", "aria-hidden": "true",
        stroke: "currentColor", "stroke-width": 2.8, "stroke-linejoin": "round", "stroke-linecap": "round" },
        s("path", { d: "M13 17C9 0 37-2 32 19", fill: "none", "stroke-width": 4 }),
        s("path", { d: "M10 21 2 15l2 9 6 6Q11 36 22 36t13-6q3-9-6-16H16z", fill: "#ffca42" }),
        s("path", { d: "M14 16h16m-9-5h3M16 24v1m10-1v1", fill: "none", stroke: "#282542" }),
      ),
      "Kettle",
    ),
    h("a", { href: "#/puzzles" }, icon("puzzles", 18), "Puzzles"),
    h("a", { href: "#/sandbox/2" }, icon("flask"), "Sandbox"),
    h("button", { "aria-label": "Why Kettle?", "aria-haspopup": "dialog", onclick: () => whyKettle(nav) },
      h("span", {}, "Why", h("span", { class: "nav-extra" }, " Kettle"), "?")),
    themeToggle(),
  );
  return nav;
}
