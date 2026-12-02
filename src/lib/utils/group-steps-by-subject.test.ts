import { describe, it, expect } from "vitest";
import { groupStepsBySubject } from "./group-steps-by-subject";

describe("groupStepsBySubject", () => {
  it.each([
    {
      lessons: [
        { subject: "fisica", step: 1, is_done: true },
        { subject: "arte", step: 1, is_done: true },
        { subject: "fisica", step: 2, is_done: true },
      ],
      name: "mixed subject",
      expected: {
        fisica: [
          { step: 1, is_done: true },
          { step: 2, is_done: true },
        ],
        arte: [{ step: 1, is_done: true }],
      },
    },
    { lessons: [], name: "no lesson", expected: {} },
    {
      lessons: [
        { subject: "fisica", step: null, is_done: true },
        { subject: "arte", step: 1, is_done: true },
        { subject: "fisica", step: 2, is_done: true },
      ],
      name: "null step",
      expected: {
        fisica: [
          { step: null, is_done: true },
          { step: 2, is_done: true },
        ],
        arte: [{ step: 1, is_done: true }],
      },
    },
    {
      lessons: [
        { subject: "fisica", step: 1, is_done: false },
        { subject: "arte", step: 1, is_done: false },
        { subject: "scienza", step: 1, is_done: true },
        { subject: "scienza", step: 2, is_done: true },
      ],
      name: "different lessons",
      expected: {
        fisica: [{ step: 1, is_done: false }],
        arte: [{ step: 1, is_done: false }],
        scienza: [
          { step: 1, is_done: true },
          { step: 2, is_done: true },
        ],
      },
    },
  ])(
    "returns $expected when the lessons are $name",
    ({ lessons, expected }) => {
      expect(groupStepsBySubject(lessons)).toEqual(expected);
    },
  );
});
