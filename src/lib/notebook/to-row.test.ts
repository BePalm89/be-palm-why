import { describe, it, expect } from "vitest";
import { toRow } from "./to-row";
import type { NotebookLesson } from "./notebook-schema";

const BASE_LESSON: NotebookLesson = {
  id: "lesson-1",
  data: "2026-11-30",
  materia: "science",
  materia_nome: "Scienze",
  tappa: 1,
  tipo: "lesson",
  titolo: "Le leve",
  testo: "Le leve sono macchine semplici.",
  curiosita: [],
  domande: [],
  flashcard: [],
};

const cases = [
  {
    bambino: undefined,
    expected: null,
  },
  {
    bambino: "",
    expected: null,
  },
  {
    bambino: " ",
    expected: null,
  },
  {
    bambino: " Le leve sono come l'altalena   ",
    expected: "Le leve sono come l'altalena",
  },
];

describe("toRow", () => {
  it.each(cases)(
    "returns kid_version $expected when bambino is $bambino",
    ({ bambino, expected }) => {
      const result = toRow({ ...BASE_LESSON, bambino }, "user-1");

      expect(result.kid_version).toBe(expected);
    },
  );

  it("returns null if main idea is undefined", () => {
    const result = toRow(
      { ...BASE_LESSON, idea_principale: undefined },
      "user-1",
    );

    expect(result.main_idea).toBe(null);
  });

  it("returns null if prossima_tappa undefined", () => {
    const result = toRow(
      { ...BASE_LESSON, prossima_tappa: undefined },
      "user-1",
    );

    expect(result.next_step).toBe(null);
  });

  it("returns null if nota undefined", () => {
    const result = toRow({ ...BASE_LESSON, nota: undefined }, "user-1");

    expect(result.note).toBe(null);
  });

  it("returns null if approfondimento undefined", () => {
    const result = toRow(
      { ...BASE_LESSON, approfondimento: undefined },
      "user-1",
    );

    expect(result.deep_dive).toBe(null);
  });

  it("does not set is_done, so a re-import never resets it (the app owns it)", () => {
    const row = toRow(BASE_LESSON, "user-1");

    expect(row).not.toHaveProperty("is_done");
  });
});
