import { s } from "./s";

const paths = {
  puzzles: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  flask: "M9 3h6 M10 3v7L3.8 19Q3 21 5 21h14q2 0 1.2-2L14 10V3 M7.5 14h9",
  reset: "M3 10a9 9 0 1 1 2 8 M3 4v6h6",
  next: "M4 12h16m-7-7 7 7-7 7",
  down: "m6 9 6 6 6-6",
  lock: "M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 15v2",
  bulb: "M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9z M10 21h4 M9 8q0-2 2-3",
  target: "M21 12a9 9 0 1 1-9-9 M17 12a5 5 0 1 1-5-5 M12 12l9-9m-4 1v3h3",
  sun: "M12 2v2 M12 20v2 M4.93 4.93l1.41 1.41 M17.66 17.66l1.41 1.41 M2 12h2 M20 12h2 M4.93 19.07l1.41-1.41 M17.66 6.34l1.41-1.41 M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  moon: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z",
};

export function icon(name: keyof typeof paths, size = 20): SVGSVGElement {
  return s(
    "svg",
    {
      width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": "true",
      fill: "none", stroke: "currentColor", "stroke-width": 2.25,
      "stroke-linecap": "round", "stroke-linejoin": "round", class: `icon icon-${name}`,
    },
    s("path", { d: paths[name] }),
  );
}
