// @vitest-environment jsdom
import { describe, it, expect, afterEach } from "vitest";
import StreakChip, { type StreakChipProps } from "./streak-chip";
import { cleanup, render, screen } from "@testing-library/react";

afterEach(cleanup);

const cases = [
  {
    streak: 0,
    expected: /^Inizia oggi$/,
  },
  {
    streak: 1,
    expected: /^Serie di 1 giorno$/,
  },
  {
    streak: 2,
    expected: /^Serie di 2 giorni$/,
  },
];

describe("StreakChip", () => {
  it.each(cases)(
    "shows $expected when streak is $streak",
    ({ streak, expected }) => {
      render(<StreakChip streak={streak} />);

      const paragraph = screen.getByRole("paragraph");
      expect(paragraph).toHaveTextContent(expected);
    },
  );
});
