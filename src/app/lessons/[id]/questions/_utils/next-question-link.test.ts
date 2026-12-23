import { describe, it, expect } from "vitest";
import { nextQuestionLink } from "./next-question-link";

const cases = [
  {
    lessonId: "abc",
    current: 1,
    total: 4,
    expected: { href: "/lessons/abc/questions?n=2", label: "Prossima domanda" },
  },
  {
    lessonId: "abc",
    current: 4,
    total: 4,
    expected: { href: "/lessons/abc", label: "Torna alla lezione" },
  },
];

describe("nextQuestionLink", () => {
  it.each(cases)(
    "returns $expected when lessonId is $lessonId, current step is $current and total steps are $total",
    ({ lessonId, current, total, expected }) => {
      expect(nextQuestionLink(lessonId, current, total)).toEqual(expected);
    },
  );
});
