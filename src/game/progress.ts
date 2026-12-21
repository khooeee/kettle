const KEY = "kettle.progress.v1";

/** The best star rating for each level, saved in the browser. */
export class Progress {
  private constructor(
    private best: Record<string, number>,
    private readonly storage: Storage | null,
  ) {}

  static load(storage: Storage | null = browserStorage()): Progress {
    try {
      const saved: unknown = JSON.parse(storage?.getItem(KEY) ?? "{}");
      return new Progress(saved && typeof saved === "object" ? (saved as Record<string, number>) : {}, storage);
    } catch {
      return new Progress({}, storage);
    }
  }

  /** 0 when the level hasn't been solved yet. */
  starsFor(levelId: string): number {
    return this.best[levelId] ?? 0;
  }

  /** Keeps the better of the saved and new ratings. */
  record(levelId: string, stars: number): void {
    if (stars <= this.starsFor(levelId)) return;
    this.best[levelId] = stars;
    this.storage?.setItem(KEY, JSON.stringify(this.best));
  }

  hasStars(): boolean {
    return Object.keys(this.best).length > 0;
  }

  /** Forgets every rating, here and in the browser. */
  reset(): void {
    this.best = {};
    this.storage?.removeItem(KEY);
  }
}

function browserStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
