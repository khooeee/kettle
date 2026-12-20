import type { Chapter } from "./chapter";
import { ENTANGLE } from "./chapters/entangle";
import { FLIP_AND_SPLIT } from "./chapters/flip-and-split";
import { HIDDEN_PHASE } from "./chapters/hidden-phase";
import { MEASURE } from "./chapters/measure";

/** Every chapter, in play order. */
export const CHAPTERS: Chapter[] = [FLIP_AND_SPLIT, HIDDEN_PHASE, ENTANGLE, MEASURE];
