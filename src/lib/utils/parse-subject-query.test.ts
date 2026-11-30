import { describe, it, expect } from "vitest";
import { parseSubjectQuery } from "./parse-subject-query";

const ALLOWED_LIST_SUBJECT = ["fisica", "matematica", "storia", "femminismo"];

const cases = [
  {
    queryParam: ["fisica"],
    allowedList: ALLOWED_LIST_SUBJECT,
    expected: { ok: true, subject: "fisica" },
  },
  {
    queryParam: ["arte"],
    allowedList: ALLOWED_LIST_SUBJECT,
    expected: { ok: false, error: "Materia non valida" },
  },
  {
    queryParam: ["fisica", "matematica"],
    allowedList: ALLOWED_LIST_SUBJECT,
    expected: { ok: false, error: "Specifica una sola materia" },
  },
  {
    queryParam: [],
    allowedList: ALLOWED_LIST_SUBJECT,
    expected: { ok: true, subject: null },
  },
  {
    queryParam: ["    Fisica  "],
    allowedList: ALLOWED_LIST_SUBJECT,
    expected: { ok: true, subject: "fisica" },
  },
];

describe("parseSubjectQuery", () => {
  it.each(cases)(
    "returns $expected when param is $queryParam and the allowed list is $allowedList",
    ({ queryParam, allowedList, expected }) => {
      expect(parseSubjectQuery(queryParam, allowedList)).toEqual(expected);
    },
  );
});
