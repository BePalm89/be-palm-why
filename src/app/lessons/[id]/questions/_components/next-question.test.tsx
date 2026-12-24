// @vitest-environment jsdom
import { describe, it, expect, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import NextQuestion, { type NextQuestionProps } from "./next-question";

const baseProps: NextQuestionProps = {
  href: "/lessons/abc/questions",
  label: "Vai avanti",
};

afterEach(cleanup);

describe("NextQuestion", () => {
  it("displays a link with the correct href and label", () => {
    render(<NextQuestion {...baseProps} />);

    const link = screen.getByRole("link", { name: "Vai avanti" });

    expect(link).toHaveAttribute("href", "/lessons/abc/questions");
  });
});
