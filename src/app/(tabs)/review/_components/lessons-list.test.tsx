// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { LessonsListItem } from "@/lib/types/lessons-list";
import LessonsList from "./lessons-list";
import { ReadonlyURLSearchParams, useSearchParams } from "next/navigation";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals(); // rimette la fetch vera dopo ogni test
});

const LESSONS: LessonsListItem[] = [
  {
    id: "2",
    date: "2026-12-08",
    subject: "fisica",
    subject_label: "Fisica",
    step: 2,
    title: "Newton",
    color: "#1B6A43",
  },
  {
    id: "1",
    date: "2026-12-07",
    subject: "fisica",
    subject_label: "Fisica",
    step: 1,
    title: "Galileo",
    color: "#1B6A43",
  },
];

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status });

vi.mock("next/navigation", () => ({
  useSearchParams: vi.fn(),
}));

beforeEach(() => {
  vi.mocked(useSearchParams).mockReturnValue(
    new URLSearchParams() as ReadonlyURLSearchParams,
  );
});

describe("LessonsList", () => {
  it("shows the loading message while waiting for the response", () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => new Promise(() => {})),
    );

    render(<LessonsList />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Caricamento delle lezioni…",
    );
    expect(
      screen.queryByText("Ancora niente da ripassare"),
    ).not.toBeInTheDocument();
  });

  it.each([
    {
      case: "the server answers 500",
      fetchMock: () =>
        vi.fn().mockResolvedValue(new Response(null, { status: 500 })),
    },
    {
      case: "the network is down",
      fetchMock: () =>
        vi.fn().mockRejectedValue(new TypeError("Failed to fetch")),
    },
  ])("shows the error message when $case", async ({ fetchMock }) => {
    vi.stubGlobal("fetch", fetchMock());

    render(<LessonsList />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Non riesco a caricare le lezioni",
    );
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(
      screen.queryByText("Ancora niente da ripassare"),
    ).not.toBeInTheDocument();
  });

  it("shows the empty state with a link to today's lesson when there are no lessons", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse([])));

    render(<LessonsList />);

    expect(
      await screen.findByText("Ancora niente da ripassare"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Vai alla lezione di oggi" }),
    ).toHaveAttribute("href", "/");
  });

  it("shows one link per lesson, in the order they arrive", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse(LESSONS)));

    render(<LessonsList />);

    await screen.findByText("Newton");

    const links = screen.getAllByRole("link");

    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute("href", "/lessons/2");
    expect(links[0]).toHaveAccessibleName(/^Newton/);
    expect(links[1]).toHaveAttribute("href", "/lessons/1");
    expect(links[1]).toHaveAccessibleName(/^Galileo/);
    expect(
      screen.queryByText("Ancora niente da ripassare"),
    ).not.toBeInTheDocument();
  });

  it("aborts the fetch request when the component unmounts", () => {
    const fetchMock = vi.fn<typeof fetch>(
      () => new Promise<Response>(() => {}),
    );

    vi.stubGlobal("fetch", fetchMock);

    const { unmount } = render(<LessonsList />);

    const signal = fetchMock.mock.calls[0][1]?.signal;

    expect(signal?.aborted).toBe(false);

    unmount();

    expect(signal?.aborted).toBe(true);
  });

  it("does not show the error message when a request is aborted (Strict Mode)", async () => {
    const fetchMock = vi.fn<typeof fetch>((_url, { signal } = {}) => {
      if (fetchMock.mock.calls.length === 1) {
        return new Promise<Response>((_resolve, reject) => {
          signal?.addEventListener("abort", () => {
            reject(new DOMException("Aborted", "AbortError"));
          });
        });
      }
      return Promise.resolve(jsonResponse(LESSONS));
    });

    vi.stubGlobal("fetch", fetchMock);

    render(<LessonsList />, { reactStrictMode: true });

    expect(await screen.findByText("Newton")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("sends the encoded title to the API", () => {
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams({
        title: "rock & roll",
      }) as ReadonlyURLSearchParams,
    );

    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse([]));
    vi.stubGlobal("fetch", fetchMock);

    render(<LessonsList />);

    expect(fetchMock.mock.calls[0][0]).toBe(
      "/api/lessons?title=rock%20%26%20roll",
    );
  });

  it("shows the no-results message with the searched title", async () => {
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams({ title: "arte" }) as ReadonlyURLSearchParams,
    );

    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse([]));
    vi.stubGlobal("fetch", fetchMock);

    render(<LessonsList />);

    expect(
      await screen.findByText("Nessuna lezione con «arte»"),
    ).toBeInTheDocument();
  });

  it("clears the error when a new search succeeds", async () => {
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams({ title: "arte" }) as ReadonlyURLSearchParams,
    );

    vi.stubGlobal(
      "fetch",
      vi
        .fn<typeof fetch>()
        .mockResolvedValueOnce(new Response(null, { status: 500 }))
        .mockResolvedValueOnce(jsonResponse([LESSONS[0]])),
    );

    const { rerender } = render(<LessonsList />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Non riesco a caricare le lezioni",
    );

    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams({ title: "Newton" }) as ReadonlyURLSearchParams,
    );

    rerender(<LessonsList />);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    expect(
      await screen.findByRole("link", { name: /^Newton/ }),
    ).toBeInTheDocument();
  });
});
