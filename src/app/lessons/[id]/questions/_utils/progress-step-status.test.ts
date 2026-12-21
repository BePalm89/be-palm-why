import { progressStepStatus, type StepStatus } from "./progress-step-status";
import { describe, it, expect } from "vitest";

const cases: { step: number; current: number; expected: StepStatus }[] = [
  { step: 1, current: 2, expected: "done" },
  { step: 2, current: 2, expected: "current" },
  { step: 3, current: 2, expected: "todo" },
];

describe("progressStepStatus", () => {
  it.each(cases)(
    "returns $expected when step is $step and current is $current",
    ({ step, current, expected }) => {
      expect(progressStepStatus(step, current)).toBe(expected);
    },
  );
});
