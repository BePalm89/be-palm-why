// @vitest-environment jsdom
import { describe, it, expect, afterEach } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SelfRating from "./self-rating";

afterEach(cleanup);

describe("SelfRating", () => {
  it("displays a group with 3 radio buttons, none selected", () => {
    render(<SelfRating />);

    const group = screen.getByRole("group", {
      name: "Com'è andata?",
    });

    const radios = within(group).getAllByRole("radio");

    expect(radios).toHaveLength(3);

    expect(
      within(group).getByRole("radio", { name: "Non lo sapevo" }),
    ).not.toBeChecked();

    expect(
      within(group).getByRole("radio", { name: "Quasi" }),
    ).not.toBeChecked();

    expect(
      within(group).getByRole("radio", { name: "Lo sapevo" }),
    ).not.toBeChecked();
  });

  it("allows selecting only one rating at a time", async () => {
    const user = userEvent.setup();

    render(<SelfRating />);

    const notKnow = screen.getByRole("radio", {
      name: "Non lo sapevo",
    });

    const almost = screen.getByRole("radio", {
      name: "Quasi",
    });

    await user.click(notKnow);

    expect(notKnow).toBeChecked();

    await user.click(almost);

    expect(almost).toBeChecked();
    expect(notKnow).not.toBeChecked();
  });
});
