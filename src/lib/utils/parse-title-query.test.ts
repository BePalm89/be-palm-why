import { describe, it, expect } from "vitest";
import { parseTitleQuery } from "./parse-title-query";

const cases = [
  { queryParam: ["roma"], expected: { ok: true, title: "%roma%" } },
  { queryParam: [""], expected: { ok: true, title: null } },
  { queryParam: [], expected: { ok: true, title: null } },
  { queryParam: ["    roma    "], expected: { ok: true, title: "%roma%" } },
  { queryParam: ["100%"], expected: { ok: true, title: "%100\\%%" } },
  {
    queryParam: ["a".repeat(100)],
    expected: { ok: true, title: `%${"a".repeat(100)}%` },
  },
  {
    queryParam: ["a".repeat(101)],
    expected: { ok: false, error: "Il titolo contiene più di 100 caratteri" },
  },
  {
    queryParam: ["roma", "romani"],
    expected: { ok: false, error: "Specifica solo un titolo" },
  },
  { queryParam: ["ro_ma"], expected: { ok: true, title: "%ro\\_ma%" } },
  { queryParam: ["ro\\ma"], expected: { ok: true, title: "%ro\\\\ma%" } },
  { queryParam: ["   "], expected: { ok: true, title: null } },
  {
    queryParam: ["%".repeat(60)],
    expected: { ok: true, title: "%" + "\\%".repeat(60) + "%" },
  },
  // limite noto: "*" resta un jolly (vedi commento in parseTitleQuery)
  {
    queryParam: ["*"],
    expected: { ok: true, title: "%*%" },
  },
];

describe("parseTitleQuery", () => {
  it.each(cases)(
    "returns $expected when title is $queryParam",
    ({ queryParam, expected }) => {
      expect(parseTitleQuery(queryParam)).toEqual(expected);
    },
  );
});
