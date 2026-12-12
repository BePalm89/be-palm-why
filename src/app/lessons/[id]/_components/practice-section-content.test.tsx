// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import PracticeSectionContent, {
  type PracticeSectionContentProps,
} from "./practice-section-content";

afterEach(cleanup);

const baseProps: PracticeSectionContentProps = {
  count: 2,
  id: "lesson-1",
};

describe("PracticeSectionContent", () => {
  it("links to the lesson questions, with title and status in its accessible name", () => {
    render(<PracticeSectionContent {...baseProps} />);

    const link = screen.getByRole("link", { name: /Rispondi alle domande/ });

    expect(screen.getByText("2 domande · da fare"));
    expect(link).toHaveAttribute("href", "/lessons/lesson-1/questions");
    expect(link).toHaveAccessibleName(
      "Rispondi alle domande 2 domande · da fare",
    );
  });
});
