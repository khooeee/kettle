import { ALL_LEVELS } from "../game/all-levels";
import { isUnlocked } from "../game/is-unlocked";
import { Progress } from "../game/progress";
import { sandboxBoard } from "../game/sandbox-board";
import { levelSelectScreen } from "./level-select-screen";
import { playScreen } from "./play-screen";

/** Shows the screen named in the URL hash: #/, #/level/2-3 or #/sandbox/3. */
export function startRouter(root: HTMLElement): void {
  const progress = Progress.load();
  const show = () => {
    root.replaceChildren(screenFor(location.hash.replace(/^#\/?/, ""), progress));
    window.scrollTo(0, 0);
  };
  window.addEventListener("hashchange", show);
  show();
}

function screenFor(route: string, progress: Progress): HTMLElement {
  const sandbox = route.match(/^sandbox(?:\/([1-4]))?$/);
  if (sandbox) return playScreen(sandboxBoard(Number(sandbox[1] ?? 2)), null, progress);
  const id = route.match(/^level\/(.+)$/)?.[1];
  const level = ALL_LEVELS.find((l) => l.id === id);
  if (level && isUnlocked(level.id, progress)) return playScreen(level, level, progress);
  return levelSelectScreen(progress);
}
