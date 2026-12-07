// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import FilterByStatus, { type FilterByStatusProps } from "./filter-by-status";

afterEach(cleanup);

const baseProps: FilterByStatusProps = {
  subjectParam: null,
  statusParam: null,
};

describe("FilterByStatus", () => {
  it("shows the correct chips for status", () => {
    render(<FilterByStatus {...baseProps} />);

    const links = screen.getAllByRole("link");

    expect(links).toHaveLength(3);

    expect(links[0].textContent).toBe("Tutte");
    expect(links[1].textContent).toBe("Da fare");
    expect(links[2].textContent).toBe("Fatte");
  });

  it("shows aria-current='page' on the 'Tutte' chip when the statusParam is null", () => {
    render(<FilterByStatus {...baseProps} />);

    const links = screen.getAllByRole("link");

    expect(links[0]).toHaveAttribute("aria-current", "page");
    expect(links[1]).not.toHaveAttribute("aria-current");
    expect(links[2]).not.toHaveAttribute("aria-current");
  });

  it("has the correct href for each status", () => {
    render(<FilterByStatus {...baseProps} />);

    const links = screen.getAllByRole("link");

    expect(links[0]).toHaveAttribute("href", "/paths");
    expect(links[1]).toHaveAttribute("href", "/paths?status=todo");
    expect(links[2]).toHaveAttribute("href", "/paths?status=done");
  });

  it("shows aria-current='page' only on the active chip", () => {
    render(<FilterByStatus {...baseProps} statusParam={"done"} />);

    const links = screen.getAllByRole("link");

    expect(links[0]).not.toHaveAttribute("aria-current");
    expect(links[1]).not.toHaveAttribute("aria-current");
    expect(links[2]).toHaveAttribute("aria-current", "page");
  });

  it("has the correct href when status is null and subject is fisica", () => {
    render(<FilterByStatus {...baseProps} subjectParam="fisica" />);

    const links = screen.getAllByRole("link");

    expect(links[0]).toHaveAttribute("href", "/paths?subject=fisica");
    expect(links[1]).toHaveAttribute(
      "href",
      "/paths?subject=fisica&status=todo",
    );
    expect(links[2]).toHaveAttribute(
      "href",
      "/paths?subject=fisica&status=done",
    );
  });

  it("has the correct href when status is done and subject is fisica", () => {
    render(
      <FilterByStatus
        {...baseProps}
        subjectParam="fisica"
        statusParam={"done"}
      />,
    );

    const links = screen.getAllByRole("link");

    expect(links[0]).toHaveAttribute("href", "/paths?subject=fisica");
    expect(links[1]).toHaveAttribute(
      "href",
      "/paths?subject=fisica&status=todo",
    );
    expect(links[2]).toHaveAttribute(
      "href",
      "/paths?subject=fisica&status=done",
    );
  });
});
