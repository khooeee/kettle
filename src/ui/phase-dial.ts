import type { Complex } from "../quantum/complex";
import { s } from "./s";

const R = 13;

export interface PhaseDialOptions {
  amplitude: Complex | null;
  /** Longest amplitude in the state; it fills the dial. */
  scale: number;
  target?: Complex | null;
  targetScale?: number;
}

/** A small clock face with an arrow: its length is the amplitude's size and its angle is the phase. */
export function phaseDial({ amplitude, scale, target, targetScale = 1 }: PhaseDialOptions): SVGSVGElement {
  const size = 2 * R + 4;
  return s(
    "svg",
    { class: "dial", width: size, height: size, viewBox: `${-size / 2} ${-size / 2} ${size} ${size}` },
    s("circle", { class: "dial-face", r: R }),
    target ? hand(target, targetScale, "dial-target") : null,
    amplitude ? hand(amplitude, scale, "dial-hand") : null,
  );
}

function hand(amplitude: Complex, scale: number, cls: string): SVGGElement | null {
  const length = (R * Math.hypot(amplitude.re, amplitude.im)) / scale;
  if (length < 1) return null;
  const angle = Math.atan2(amplitude.im, amplitude.re);
  const x = length * Math.cos(angle);
  const y = -length * Math.sin(angle);
  return s("g", { class: cls }, s("line", { x1: 0, y1: 0, x2: x, y2: y }), s("circle", { cx: x, cy: y, r: 2.2 }));
}
