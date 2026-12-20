import type { Complex } from "../quantum/complex";
import { s } from "./s";

/** The reference direction is right. Zero-probability outcomes have no phase. */
export function phaseDial(amplitude: Complex): SVGSVGElement {
  const visible = Math.hypot(amplitude.re, amplitude.im) > 1e-6;
  const degrees = Math.round((Math.atan2(amplitude.im, amplitude.re) * 180) / Math.PI);
  return s(
    "svg",
    {
      class: "dial", width: 26, height: 26, viewBox: "-13 -13 26 26",
      role: "img", "aria-label": visible ? `Phase ${(degrees + 360) % 360} degrees` : "No phase",
    },
    s("circle", { r: 12, fill: "white", stroke: "currentColor", opacity: visible ? 1 : 0.15 }),
    visible ? s("path", {
      d: "M-7 0h14M2-5l5 5-5 5", transform: `rotate(${-degrees})`,
      stroke: "currentColor", "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none",
    }) : null,
  );
}
