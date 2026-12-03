import { describe, it, expect } from "vitest";
import { streak } from "./streak";

const cases = [
  {
    name: "just yesterday done",
    lessons: [
      { date: "2026-12-03", is_done: false },
      { date: "2026-12-02", is_done: true },
    ],
    today: "2026-12-03",
    expected: 1,
  },
  {
    name: "lesson of today already done",
    lessons: [
      { date: "2026-12-03", is_done: true },
      { date: "2026-12-02", is_done: true },
    ],
    today: "2026-12-03",
    expected: 2,
  },
  {
    name: "three done lessons",
    lessons: [
      { date: "2026-12-03", is_done: true },
      { date: "2026-12-02", is_done: true },
      { date: "2026-12-01", is_done: true },
      { date: "2026-11-30", is_done: false },
    ],
    today: "2026-12-03",
    expected: 3,
  },
  {
    name: "missing lessons",
    lessons: [
      { date: "2026-12-01", is_done: true },
      { date: "2026-11-30", is_done: true },
      { date: "2026-11-28", is_done: true },
      { date: "2026-11-27", is_done: false },
    ],
    today: "2026-12-01",
    expected: 3,
  },
  {
    name: "no lessons",
    lessons: [],
    today: "2026-12-03",
    expected: 0,
  },
  {
    name: "all lessons are not done",
    lessons: [
      { date: "2026-12-03", is_done: false },
      { date: "2026-12-02", is_done: false },
      { date: "2026-12-01", is_done: false },
    ],
    today: "2026-12-03",
    expected: 0,
  },
  {
    name: "no lesson for today",
    lessons: [
      { date: "2026-12-02", is_done: true },
      { date: "2026-12-01", is_done: true },
      { date: "2026-11-30", is_done: false },
    ],
    today: "2026-12-03",
    expected: 2,
  },
  {
    name: "no sorted date",
    lessons: [
      { date: "2026-11-29", is_done: true },
      { date: "2026-11-30", is_done: true },
      { date: "2026-12-01", is_done: true },
      { date: "2026-11-28", is_done: false },
    ],
    today: "2026-12-01",
    expected: 3,
  },
  {
    name: "no done lesson not the oldest one",
    lessons: [
      { date: "2026-12-03", is_done: true },
      { date: "2026-12-02", is_done: true },
      { date: "2026-12-01", is_done: false },
      { date: "2026-11-30", is_done: true },
    ],
    today: "2026-12-03",
    expected: 2,
  },
  {
    name: "two lesson same day but one was done the other not",
    lessons: [
      { date: "2026-12-03", is_done: true },
      { date: "2026-12-02", is_done: true },
      { date: "2026-12-01", is_done: false },
      { date: "2026-12-01", is_done: true },
    ],
    today: "2026-12-03",
    expected: 3,
  },
];

describe("streak", () => {
  it.each(cases)(
    "returns streak $expected when $name",
    ({ lessons, today, expected }) => {
      expect(streak(lessons, today)).toBe(expected);
    },
  );
});
