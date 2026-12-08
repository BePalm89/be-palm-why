// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import LessonsListRow from "./lessons-list-row";
import { LessonsListItem } from "@/lib/types/lessons-list";

afterEach(cleanup);
const baseProps: LessonsListItem = {
  id: "1",
  date: "2026-12-08",
  subject: "fisica",
  subject_label: "Fisica",
  step: 1,
  title: "Galileo",
  color: "#1B6A43",
};

describe("LessonsListRow", () => {
  it("shows the Galileo Fisica · Tappa 1 8 dicembre", () => {
    render(<LessonsListRow {...baseProps} />);

    const link = screen.getByRole("link", { name: /Galileo/ });

    expect(screen.getByText("Galileo")).toBeInTheDocument();
    expect(screen.getByText("8 dicembre")).toBeInTheDocument();
    expect(screen.getByText("Fisica · Tappa 1")).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/lessons/1");
    expect(link).toHaveAccessibleName("Galileo Fisica · Tappa 1 8 dicembre");
  });

  it("shows the Galileo Fisica 8 dicembre when step is null", () => {
    render(<LessonsListRow {...baseProps} step={null} />);

    const link = screen.getByRole("link", { name: /Galileo/ });

    expect(screen.getByText("Galileo")).toBeInTheDocument();
    expect(screen.getByText("8 dicembre")).toBeInTheDocument();
    expect(screen.getByText("Fisica")).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/lessons/1");
    expect(link).toHaveAccessibleName("Galileo Fisica 8 dicembre");
  });

  it("shows the Galileo 8 dicembre when step is null and subject is null", () => {
    render(<LessonsListRow {...baseProps} step={null} subject_label={null} />);

    const link = screen.getByRole("link", { name: /Galileo/ });

    expect(screen.getByText("Galileo")).toBeInTheDocument();
    expect(screen.getByText("8 dicembre")).toBeInTheDocument();
    expect(screen.queryByTestId("lesson-badge")).not.toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/lessons/1");
    expect(link).toHaveAccessibleName("Galileo 8 dicembre");
  });

  it("shows the correct title when the title is very long", () => {
    render(
      <LessonsListRow
        {...baseProps}
        title="I trattati di pace, la Società delle Nazioni e la 'vittoria mutilata'"
      />,
    );

    const link = screen.getByRole("link", {
      name: /I trattati di pace, la Società delle Nazioni e la 'vittoria mutilata'/,
    });

    expect(
      screen.getByText(
        "I trattati di pace, la Società delle Nazioni e la 'vittoria mutilata'",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("8 dicembre")).toBeInTheDocument();
    expect(screen.getByText("Fisica · Tappa 1")).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/lessons/1");
    expect(link).toHaveAccessibleName(
      "I trattati di pace, la Società delle Nazioni e la 'vittoria mutilata' Fisica · Tappa 1 8 dicembre",
    );
  });
});
