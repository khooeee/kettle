import { h } from "./h";
import { icon } from "./icon";

/** A button that asks for confirmation before erasing the player's stars. */
export function resetProgress(onReset: () => void): HTMLElement {
  const ask = h("button", { class: "quiet", onclick: () => setAsking(true) }, icon("reset", 16), "Reset progress");
  const cancel = h("button", { onclick: () => setAsking(false) }, "Cancel");
  const confirm = h(
    "div",
    { class: "actions", role: "group", "aria-labelledby": "reset-question", hidden: true },
    h("p", { id: "reset-question" }, "Erase all your stars and start over? You can't undo this."),
    h("button", { class: "danger", onclick: onReset }, "Erase stars"),
    cancel,
  );

  function setAsking(asking: boolean): void {
    ask.hidden = asking;
    confirm.hidden = !asking;
    (asking ? cancel : ask).focus();
  }

  return h("div", { class: "reset-progress" }, ask, confirm);
}
