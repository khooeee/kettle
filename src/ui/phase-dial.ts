import type { Complex } from "../quantum/complex";
import { s } from "./s";

/** The reference direction is right. Zero-probability outcomes have no phase. */
export function phaseDial(amplitude: Complex, previous?: Complex): SVGSVGElement {
  const degrees = direction(amplitude);
  const before = previous && direction(previous);
  // Rotate the finished dial from its previous direction along the shorter arc.
  const offset = degrees != null && before != null ? (degrees - before + 540) % 360 - 180 : 0;
  return s(
    "svg",
    {
      class: offset ? "dial turning" : "dial", width: 26, height: 26, viewBox: "-13 -13 26 26",
      style: offset ? `--from-angle:${offset}deg` : null,
      role: "img", "aria-label": degrees === null ? "No phase" : `Phase ${degrees} degrees`,
    },
    s("circle", { r: 12, fill: "var(--surface)", stroke: "currentColor", opacity: degrees === null ? 0.15 : 1 }),
    degrees !== null ? s("path", {
      d: "M-7 0h14M2-5l5 5-5 5", transform: `rotate(${-degrees})`,
      stroke: "currentColor", "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none",
    }) : null,
  );
}

function direction(amplitude: Complex): number | null {
  if (Math.hypot(amplitude.re, amplitude.im) <= 1e-6) return null;
  return (Math.round(Math.atan2(amplitude.im, amplitude.re) * 180 / Math.PI) + 360) % 360;
}
