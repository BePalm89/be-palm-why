import { describe, it, expect } from "vitest";
import { pathsHref } from "./paths-href";
import { Status } from "../types/status-filter";

type Case = {
  paramSubject: string | null;
  paramStatus: Status;
  expected: string;
};

const cases: Case[] = [
  {
    paramSubject: null,
    paramStatus: null,
    expected: "/paths",
  },
  {
    paramSubject: "psicologia",
    paramStatus: "todo",
    expected: "/paths?subject=psicologia&status=todo",
  },
  {
    paramSubject: "psicologia",
    paramStatus: null,
    expected: "/paths?subject=psicologia",
  },
  {
    paramSubject: null,
    paramStatus: "done",
    expected: "/paths?status=done",
  },
  {
    paramSubject: "storia arte",
    paramStatus: null,
    expected: "/paths?subject=storia%20arte",
  },
];

describe("pathHref", () => {
  it.each(cases)(
    "returns $expected when subject param is $paramSubject and status param is $paramStatus",
    ({ paramSubject, paramStatus, expected }) => {
      expect(pathsHref(paramSubject, paramStatus)).toBe(expected);
    },
  );
});
