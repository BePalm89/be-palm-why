// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  ReadonlyURLSearchParams,
  useRouter,
  useSearchParams,
} from "next/navigation";
import FilterByTitle from "./filter-by-title";

vi.mock("next/navigation", () => ({
  useSearchParams: vi.fn(),
  useRouter: vi.fn(),
}));

const replace = vi.fn();

beforeEach(() => {
  replace.mockClear(); // azzera le chiamate del test precedente
  vi.mocked(useRouter).mockReturnValue({ replace } as unknown as ReturnType<
    typeof useRouter
  >);
  vi.mocked(useSearchParams).mockReturnValue(
    new URLSearchParams() as ReadonlyURLSearchParams,
  );
});

afterEach(() => {
  cleanup();
});

describe("FilterByTitle", () => {
  it("has a search field labelled for screen readers", () => {
    render(<FilterByTitle />);

    const search = screen.getByRole("searchbox", {
      name: "Cerca tra le lezioni",
    });
    expect(search).toHaveValue("");
  });

  it("starts with the title from the URL", () => {
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams({ title: "arte" }) as ReadonlyURLSearchParams,
    );

    render(<FilterByTitle />);

    const search = screen.getByRole("searchbox", {
      name: "Cerca tra le lezioni",
    });
    expect(search).toHaveValue("arte");
  });

  it("puts the encoded title in the URL while typing", async () => {
    const user = userEvent.setup();

    render(<FilterByTitle />);

    const search = screen.getByRole("searchbox", {
      name: "Cerca tra le lezioni",
    });

    await user.type(search, "rock & roll");

    expect(replace).toHaveBeenLastCalledWith("/review?title=rock%20%26%20roll");
  });

  it("removes the title from the URL when the field is cleared", async () => {
    const user = userEvent.setup();

    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams({ title: "arte" }) as ReadonlyURLSearchParams,
    );

    render(<FilterByTitle />);

    const search = screen.getByRole("searchbox", {
      name: "Cerca tra le lezioni",
    });

    expect(search).toHaveValue("arte");

    await user.clear(search);

    expect(replace).toHaveBeenLastCalledWith("/review");
  });
});
