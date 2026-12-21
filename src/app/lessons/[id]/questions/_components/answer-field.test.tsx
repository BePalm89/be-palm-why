// @vitest-environment jsdom
import { describe, it, expect, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import AnswerField from "./answer-field";

afterEach(cleanup);

describe("AnswerField", () => {
  it("renders the answer field", () => {
    render(<AnswerField />);

    const field = screen.getByRole("textbox", {
      name: "La tua risposta",
    });

    expect(field).toBeInTheDocument();
  });
});
