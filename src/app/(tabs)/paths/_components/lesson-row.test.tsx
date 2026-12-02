// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import LessonRow, { type LessonRowProps } from "./lesson-row";

afterEach(cleanup);

const baseProps: LessonRowProps = {
  step: 1,
  title: "Socrate",
  date: "2026-10-10",
  id: "1",
  color: null,
  is_done: true,
};

describe("LessonRow", () => {
  it("shows the correct title, formatted date, step and 'fatta' for a lesson that has is done true", () => {
    render(<LessonRow {...baseProps} />);

    const link = screen.getByRole("link", { name: /Socrate/ });

    expect(screen.getByText("Socrate")).toBeInTheDocument();
    expect(screen.getByText("10 ottobre")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("Tappa 1")).toBeInTheDocument();
    expect(screen.getByText("Fatta")).toBeInTheDocument();
    expect(screen.queryByText("Da fare")).not.toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/lessons/1");
    expect(link).toHaveAccessibleName("Tappa 1 Socrate 10 ottobre Fatta");
  });

  it("shows non assegnata and a - when step is null", () => {
    render(<LessonRow {...baseProps} step={null} />);

    expect(screen.getByText("–")).toBeInTheDocument();
    expect(screen.getByText("Tappa non assegnata")).toBeInTheDocument();
  });

  it("shows the correct title, formatted date, step and 'da fare' for a lesson that has is done false", () => {
    render(<LessonRow {...baseProps} is_done={false} />);

    const link = screen.getByRole("link", { name: /Socrate/ });

    expect(screen.getByText("Socrate")).toBeInTheDocument();
    expect(screen.getByText("10 ottobre")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("Tappa 1")).toBeInTheDocument();
    expect(screen.getByText("Da fare")).toBeInTheDocument();
    expect(screen.queryByText("Fatta")).not.toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/lessons/1");
    expect(link).toHaveAccessibleName("Tappa 1 Socrate 10 ottobre Da fare");
  });
});
