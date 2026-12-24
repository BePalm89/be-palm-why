// @vitest-environment jsdom
import { describe, it, expect, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LessonAnswer, { type LessonAnswerProps } from "./lesson-answer";

const baseProps: LessonAnswerProps = {
  answer: "Popolo, territorio e sovranità.",
};

afterEach(cleanup);

describe("LessonAnswer", () => {
  it("renders 'mostra la risposta' button when first loading the component, after click it shows the box with the answer that has focus", async () => {
    render(<LessonAnswer {...baseProps} />);

    const answerSectionBefore = screen.queryByRole("region", {
      name: "La risposta della lezione",
    });

    const selfRatingBefore = screen.queryByRole("group", {
      name: "Com'è andata?",
    });

    expect(
      screen.getByRole("button", { name: "Mostra la risposta" }),
    ).toBeInTheDocument();

    expect(answerSectionBefore).not.toBeInTheDocument();
    expect(selfRatingBefore).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button"));

    expect(
      screen.queryByRole("button", { name: "Mostra la risposta" }),
    ).not.toBeInTheDocument();

    const paragraph = screen.getByRole("paragraph");

    expect(paragraph).toHaveTextContent("Popolo, territorio e sovranità.");

    const answerSectionAfter = screen.getByRole("region", {
      name: "La risposta della lezione",
    });

    const selfRatingAfter = screen.getByRole("group", {
      name: "Com'è andata?",
    });

    expect(answerSectionAfter).toHaveFocus();
    expect(selfRatingAfter).toBeInTheDocument();
  });
});
