import { describe, it, expect } from "vitest";
import { hasPendingLessonToday } from "./has-pending-lesson-today";

const cases = [
  {
    name: "no lessons at all",
    lessons: [],
    today: "2026-12-04",
    expected: false,
  },
  {
    name: "lesson today but not yet done",
    lessons: [{ date: "2026-12-04", is_done: false }],
    today: "2026-12-04",
    expected: true,
  },
  {
    name: "lesson today already done",
    lessons: [{ date: "2026-12-04", is_done: true }],
    today: "2026-12-04",
    expected: false,
  },
  {
    name: "no lesson today",
    lessons: [{ date: "2026-12-03", is_done: false }],
    today: "2026-12-04",
    expected: false,
  },
  {
    name: "two lesson today one done and the other no",
    lessons: [
      { date: "2026-12-04", is_done: true },
      { date: "2026-12-04", is_done: false },
    ],
    today: "2026-12-04",
    expected: false,
  },
  {
    name: "two lessons today both not done",
    lessons: [
      { date: "2026-12-04", is_done: false },
      { date: "2026-12-04", is_done: false },
    ],
    today: "2026-12-04",
    expected: true,
  },
  {
    name: "some lessons and today lesson is not done",
    lessons: [
      { date: "2026-12-03", is_done: true },
      { date: "2026-12-04", is_done: false },
    ],
    today: "2026-12-04",
    expected: true,
  },
];

describe("hasPendingLessonToday", () => {
  it.each(cases)(
    "return $expected when $name",
    ({ lessons, today, expected }) => {
      expect(hasPendingLessonToday(lessons, today)).toBe(expected);
    },
  );
});
