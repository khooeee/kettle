import { ALL_LEVELS } from "../game/all-levels";
import { isUnlocked } from "../game/is-unlocked";
import { Progress } from "../game/progress";
import { sandboxBoard } from "../game/sandbox-board";
import { levelSelectScreen } from "./level-select-screen";
import { navigation } from "./navigation";
import { playScreen } from "./play-screen";

export function startRouter(root: HTMLElement): void {
  const progress = Progress.load();
  const show = () => {
    const route = location.hash.replace(/^#\/?/, "");
    const screen = screenFor(route, progress);
    root.replaceChildren(navigation(), screen);
    document.title = `${screen.querySelector("h1")?.textContent} · Kettle`;
    window.scrollTo(0, 0);
  };
  window.addEventListener("hashchange", show);
  show();
}

function screenFor(route: string, progress: Progress): HTMLElement {
  const sandbox = route.match(/^sandbox(?:\/([1-4]))?$/);
  if (sandbox) return playScreen(sandboxBoard(Number(sandbox[1] ?? 2)), null, progress);

  const id = route.match(/^level\/(.+)$/)?.[1];
  const level = route
    ? ALL_LEVELS.find((l) => l.id === id)
    : ALL_LEVELS.find((l) => !progress.starsFor(l.id));
  if (!level || !isUnlocked(level.id, progress)) return levelSelectScreen(progress);

  // Keep Back on this puzzle even if the player has since unlocked the next one.
  if (!route) history.replaceState(null, "", `#/level/${level.id}`);
  return playScreen(level, level, progress);
}
