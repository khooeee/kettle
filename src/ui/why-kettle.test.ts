// @vitest-environment happy-dom
import { afterEach, expect, it } from "vitest";
import { navigation } from "./navigation";

afterEach(() => document.body.replaceChildren());

it("explains the name on top of the current screen, then gets out of the way", () => {
  document.body.append(navigation());
  const open = document.querySelector<HTMLButtonElement>('button[aria-label="Why Kettle?"]')!;
  expect(open.textContent).toBe("Why Kettle?");
  const hash = location.hash;

  open.click();
  const dialog = document.querySelector("dialog")!;
  expect(dialog.open).toBe(true);
  expect(dialog.textContent).toContain("called a ket.");
  expect(location.hash).toBe(hash);

  dialog.querySelector("p")!.click();
  expect(dialog.open).toBe(true);
  dialog.querySelector<HTMLButtonElement>(".primary")!.click();
  expect(document.querySelector("dialog")).toBeNull();

  open.click();
  document.querySelector("dialog")!.click();
  expect(document.querySelector("dialog")).toBeNull();
});
