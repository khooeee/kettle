import { s } from "./s";

const WIDTH = 72;
const HEIGHT = 48;

/** Draws two cycles of a wave. A negative height starts by falling, and 0 is a flat line. */
export function wave(height: number, kind: "part" | "total"): SVGSVGElement {
  const points = Array.from({ length: WIDTH / 2 + 1 }, (_, i) => {
    const y = HEIGHT / 2 - height * Math.sin((i * 2 / WIDTH) * 4 * Math.PI);
    return `${i * 2} ${y.toFixed(1)}`;
  });
  return s(
    "svg",
    { class: `wave wave-${kind}`, viewBox: `0 0 ${WIDTH} ${HEIGHT}` },
    s("path", {
      d: `M${points.join("L")}`, fill: "none", stroke: "currentColor", "stroke-width": 3,
      "stroke-linecap": "round", "stroke-linejoin": "round",
    }),
  );
}
