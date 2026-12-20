import { CHAPTERS } from "./chapters";
import type { Level } from "./level";

/** Every level across all chapters, in play order. */
export const ALL_LEVELS: Level[] = CHAPTERS.flatMap((chapter) => chapter.levels);
