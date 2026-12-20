import type { Level } from "./level";

/** A run of levels built around one idea. */
export interface Chapter {
  title: string;
  blurb: string;
  levels: Level[];
}
