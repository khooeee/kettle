import { appendChildren, setAttrs, type Attr, type Child } from "./h";

/** Creates an SVG element, the SVG twin of h(). */
export function s<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, Attr> = {},
  ...children: Child[]
): SVGElementTagNameMap[K] {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  setAttrs(el, attrs);
  appendChildren(el, children);
  return el;
}
