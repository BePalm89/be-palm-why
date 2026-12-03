// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { setLessonDone } from "../actions";
import LessonDoneButton from "./lesson-done-button";

// L'action vera parlerebbe con Supabase: nel test la sostituiamo con un finto
vi.mock("../actions", () => ({
  setLessonDone: vi.fn(),
}));

const ERROR = "Non sono riuscita a salvare. Riprova.";

afterEach(cleanup);
beforeEach(() => vi.clearAllMocks());

describe("LessonDoneButton", () => {
  it.each([
    { isDone: false, label: "Segna come fatta" },
    { isDone: true, label: "Segna come da fare" },
  ])("shows '$label' when isDone is $isDone", ({ isDone, label }) => {
    render(<LessonDoneButton lessonId="id1" isDone={isDone} />);

    expect(screen.getByRole("button", { name: label })).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it.each([
    { isDone: false, expected: true },
    { isDone: true, expected: false },
  ])(
    "calls setLessonDone with $expected when isDone is $isDone",
    async ({ isDone, expected }) => {
      vi.mocked(setLessonDone).mockResolvedValue(undefined);
      render(<LessonDoneButton lessonId="id1" isDone={isDone} />);

      await userEvent.click(screen.getByRole("button"));

      expect(setLessonDone).toHaveBeenCalledExactlyOnceWith("id1", expected);
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    },
  );

  it("shows the error message when the action fails", async () => {
    vi.mocked(setLessonDone).mockResolvedValue({ error: ERROR });
    render(<LessonDoneButton lessonId="id1" isDone={false} />);

    await userEvent.click(screen.getByRole("button"));

    expect(await screen.findByRole("alert")).toHaveTextContent(ERROR);
  });

  it("clears the old error when the next click succeeds", async () => {
    vi.mocked(setLessonDone)
      .mockResolvedValueOnce({ error: ERROR })
      .mockResolvedValueOnce(undefined);
    render(<LessonDoneButton lessonId="id1" isDone={false} />);

    await userEvent.click(screen.getByRole("button"));
    expect(await screen.findByRole("alert")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button"));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("switches to 'Segna come da fare' right after the click and keeps it when the save succeeds", async () => {
    const { promise, resolve } = Promise.withResolvers<undefined>();
    vi.mocked(setLessonDone).mockReturnValue(promise);

    const { rerender } = render(
      <LessonDoneButton lessonId="id1" isDone={false} />,
    );

    await userEvent.click(screen.getByRole("button"));

    expect(
      screen.getByRole("button", { name: "Segna come da fare" }),
    ).toBeInTheDocument();

    rerender(<LessonDoneButton lessonId="id1" isDone={true} />);

    resolve(undefined);

    await waitFor(() =>
      expect(screen.getByRole("button")).toHaveAttribute(
        "aria-disabled",
        "false",
      ),
    );

    expect(
      await screen.findByRole("button", { name: "Segna come da fare" }),
    ).toBeInTheDocument();
  });

  it("goes back to 'Segna come fatta' and shows the error when the save fails", async () => {
    const { promise, resolve } = Promise.withResolvers<
      { error: string } | undefined
    >();
    vi.mocked(setLessonDone).mockReturnValue(promise);

    render(<LessonDoneButton lessonId="id1" isDone={false} />);

    await userEvent.click(screen.getByRole("button"));

    expect(
      screen.getByRole("button", { name: "Segna come da fare" }),
    ).toBeInTheDocument();

    resolve({ error: ERROR });

    expect(await screen.findByRole("alert")).toHaveTextContent(ERROR);

    expect(
      screen.getByRole("button", { name: "Segna come fatta" }),
    ).toBeInTheDocument();
  });
});
