import { describe, it, expect } from "vitest";
import { streakLabel } from "./streak-label";

const cases = [
  { streak: 0, expected: "Inizia oggi" },
  { streak: 1, expected: "1 giorno" },
  { streak: 2, expected: "2 giorni" },
];

describe("streakLabel", () => {
  it.each(cases)(
    "returns $expected when streak is $streak",
    ({ streak, expected }) => {
      expect(streakLabel(streak)).toBe(expected);
    },
  );
});
