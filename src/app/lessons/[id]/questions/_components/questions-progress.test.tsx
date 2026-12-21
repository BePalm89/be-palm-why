// @vitest-environment jsdom
import { describe, it, expect, afterEach } from "vitest";
import { cleanup, render } from "@testing-library/react";
import QuestionsProgress from "./questions-progress";
import { type StepStatus } from "../_utils/progress-step-status";

afterEach(cleanup);

const cases: { total: number; current: number; expected: StepStatus[] }[] = [
  { total: 3, current: 1, expected: ["current", "todo", "todo"] },
  { total: 3, current: 3, expected: ["done", "done", "current"] },
  { total: 4, current: 2, expected: ["done", "current", "todo", "todo"] },
];

describe("QuestionsProgress", () => {
  it.each(cases)(
    "shows $expected when total is $total and current is $current",
    ({ total, current, expected }) => {
      const { container } = render(
        <QuestionsProgress total={total} current={current} />,
      );

      const steps = container.querySelectorAll("[data-status]");
      const statuses = Array.from(steps, (step) =>
        step.getAttribute("data-status"),
      );

      expect(statuses).toEqual(expected);
    },
  );

  it("is hidden from screen readers", () => {
    const { container } = render(<QuestionsProgress total={3} current={1} />);

    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });
});
