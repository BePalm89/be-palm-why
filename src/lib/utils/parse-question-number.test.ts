import { describe, it, expect } from "vitest";
import { parseQuestionNumber } from "./parse-question-number";

const cases = [
  {
    param: undefined,
    expected: 1,
  },
  {
    param: "0",
    expected: null,
  },
  {
    param: "abc",
    expected: null,
  },
  {
    param: "2",
    expected: 2,
  },
  {
    param: "3",
    expected: 3,
  },
  {
    param: ["2", "3"],
    expected: null,
  },
  {
    param: "2f3",
    expected: null,
  },
  {
    param: "-1",
    expected: null,
  },
  {
    param: "-0.5",
    expected: null,
  },
  {
    param: "2.5",
    expected: null,
  },
  {
    param: "",
    expected: 1,
  },
  {
    param: "   ",
    expected: 1,
  },
  {
    param: " 2 ",
    expected: 2,
  },
  {
    param: "02",
    expected: 2,
  },
  {
    param: "00002",
    expected: 2,
  },
];

describe("parseQuestionNumber", () => {
  it.each(cases)(
    "returns $expected when param is $param",
    ({ param, expected }) => {
      expect(parseQuestionNumber(param)).toBe(expected);
    },
  );
});
