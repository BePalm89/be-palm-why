import { describe, it, expect } from "vitest";
import { questionsLabel } from "./questions-label";

const cases = [
  { count: 1, expected: "1 domanda · da fare" },
  { count: 2, expected: "2 domande · da fare" },
];

describe("questionsLabel", () => {
  it.each(cases)(
    "returns $expected when count is $count",
    ({ count, expected }) => {
      expect(questionsLabel(count)).toBe(expected);
    },
  );
});
