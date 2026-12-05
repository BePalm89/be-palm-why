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

const casesFlame = [
  {
    streak: 5,
    waitingForToday: false,
    flameFilled: "currentColor",
    accessibleName: /^Serie di 5 giorni$/,
  },
  {
    streak: 5,
    waitingForToday: true,
    flameFilled: "none",
    accessibleName: /^Serie di 5 giorni, aspetta la lezione di oggi$/,
  },
  {
    streak: 0,
    waitingForToday: false,
    flameFilled: "none",
    accessibleName: /^Inizia oggi$/,
  },
  {
    streak: 0,
    waitingForToday: true,
    flameFilled: "none",
    accessibleName: /^Inizia oggi$/,
  },
];

describe("StreakChip", () => {
  it.each(cases)(
    "shows $expected when streak is $streak",
    ({ streak, expected }) => {
      render(<StreakChip streak={streak} waitingForToday={false} />);

      const paragraph = screen.getByRole("paragraph");
      expect(paragraph).toHaveTextContent(expected);
    },
  );

  it.each(casesFlame)(
    "returns $accessibleName when streak is $streak and waiting for today is $waitingForToday",
    ({ streak, waitingForToday, flameFilled, accessibleName }) => {
      const { container } = render(
        <StreakChip streak={streak} waitingForToday={waitingForToday} />,
      );
      const flame = container.querySelector("svg");

      const paragraph = screen.getByRole("paragraph");
      expect(paragraph).toHaveTextContent(accessibleName);

      expect(flame).toHaveAttribute("fill", flameFilled);
    },
  );
});
