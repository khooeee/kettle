import { CHAPTERS } from "./chapters";
import type { Progress } from "./progress";

/** The first level of every chapter is open. Each later level opens once the one before it is solved. */
export function isUnlocked(levelId: string, progress: Progress): boolean {
  for (const chapter of CHAPTERS) {
    const index = chapter.levels.findIndex((level) => level.id === levelId);
    if (index === 0) return true;
    if (index > 0) return progress.starsFor(chapter.levels[index - 1].id) > 0;
  }
  return false;
}
