import { h } from "./h";
import kettle from "./kettle.svg";
import { s } from "./s";

/** Opens a short note about the game's name on top of the current screen. */
export function whyKettle(host: HTMLElement): void {
  const dialog: HTMLDialogElement = h(
    "dialog",
    { class: "why", "aria-labelledby": "why-title", onclick: (event) => { if (event.target === dialog) dialog.close(); } },
    h("div", { class: "why-body" },
      h("div", { class: "why-pun", role: "img", "aria-label": "A ket and a kettle" },
        ketSymbol(), h("img", { src: kettle, alt: "", width: 126, height: 103 })),
      h("h2", { id: "why-title" }, "Why Kettle?"),
      h("p", {}, "Physicists write a qubit that’s 0 as |0⟩. That symbol is called a ", h("strong", {}, "ket"), "."),
      h("p", {}, "Every line in this game starts with a ket, so the game became Kettle."),
      h("p", {}, "The mirror image, ⟨0|, is called a ", h("strong", {}, "bra"),
        ". Put the two together and you get a bra-ket, or bracket. The physicist Paul Dirac named them in 1939."),
      h("button", { class: "primary", onclick: () => dialog.close() }, "Got it"),
    ),
  );
  dialog.addEventListener("close", () => dialog.remove());
  host.append(dialog);
  dialog.showModal();
}

/** Drawn, because the game's fonts have no ⟩. */
function ketSymbol(): SVGSVGElement {
  return s(
    "svg",
    {
      width: 126, height: 84, viewBox: "0 0 90 60", fill: "none", stroke: "currentColor",
      "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round",
    },
    s("path", { d: "M12 6v48M66 6l14 24-14 24" }),
    s("ellipse", { cx: 39, cy: 30, rx: 11, ry: 16 }),
  );
}
