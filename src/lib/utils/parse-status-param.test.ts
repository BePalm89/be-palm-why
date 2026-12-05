import { describe, it, expect } from "vitest";
import { parseStatusParam } from "./parse-status-param";

const cases = [
  {
    param: "todo",
    expected: "todo",
  },
  {
    param: "done",
    expected: "done",
  },
  {
    param: undefined,
    expected: null,
  },
  {
    param: ["todo", "done"],
    expected: null,
  },
  {
    param: "Todo",
    expected: "todo",
  },
  {
    param: "   done   ",
    expected: "done",
  },
  {
    param: "other",
    expected: null,
  },
  {
    param: "",
    expected: null,
  },
];

describe("parseStatusParam", () => {
  it.each(cases)(
    "returns $expected when param is $param",
    ({ param, expected }) => {
      expect(parseStatusParam(param)).toBe(expected);
    },
  );
});
