// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";
import QuestionsSkeleton from "./questions-skeleton";

afterEach(cleanup);

vi.mock("next/navigation", () => ({
  useParams: () => ({ id: "lesson-1" }),
}));

describe("QuestionsSkeleton", () => {
  it("announces that the question is loading", () => {
    render(<QuestionsSkeleton />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Caricamento della domanda",
    );

    expect(
      within(screen.getByRole("status")).queryByRole("link"),
    ).not.toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "Torna alla lezione" }),
    ).toHaveAttribute("href", "/lessons/lesson-1");
  });
});
