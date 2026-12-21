import { expect, it } from "vitest";
import { isUnlocked } from "./is-unlocked";
import { Progress } from "./progress";
import { starRating } from "./star-rating";

const memoryStorage = (): Storage => {
  const data = new Map<string, string>();
  return {
    get length() { return data.size; },
    clear: () => data.clear(),
    getItem: (k) => data.get(k) ?? null,
    key: (i) => [...data.keys()][i] ?? null,
    removeItem: (k) => void data.delete(k),
    setItem: (k, v) => void data.set(k, v),
  };
};

it("keeps the best rating and survives a reload", () => {
  const storage = memoryStorage();
  const progress = Progress.load(storage);
  progress.record("1-1", 2);
  progress.record("1-1", 1);
  expect(Progress.load(storage).starsFor("1-1")).toBe(2);
});

it("forgets every rating after a reset, even after a reload", () => {
  const storage = memoryStorage();
  const progress = Progress.load(storage);
  expect(progress.hasStars()).toBe(false);
  progress.record("1-1", 3);
  expect(progress.hasStars()).toBe(true);
  progress.reset();
  expect(progress.hasStars()).toBe(false);
  expect(isUnlocked("1-2", progress)).toBe(false);
  expect(Progress.load(storage).starsFor("1-1")).toBe(0);
});

it("opens each chapter's first level and the next one after a solve", () => {
  const progress = Progress.load(memoryStorage());
  expect(isUnlocked("1-1", progress)).toBe(true);
  expect(isUnlocked("3-1", progress)).toBe(true);
  expect(isUnlocked("1-2", progress)).toBe(false);
  progress.record("1-1", 3);
  expect(isUnlocked("1-2", progress)).toBe(true);
});

it("rates stars against par", () => {
  expect([2, 3, 4, 5, 6].map((used) => starRating(used, 3))).toEqual([3, 3, 2, 2, 1]);
});
