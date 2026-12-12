import { describe, it, expect } from "vitest";
import { toCardRows } from "./to-card-rows";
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

const LESSON_ID = "lesson-uuid";
const USER_ID = "user-1";

describe("toCardRows", () => {
  it("returns no cards when the lesson has no questions and no flashcards", () => {
    expect(toCardRows(BASE_LESSON, LESSON_ID, USER_ID)).toEqual([]);
  });

  it("creates a review card for each question and a flashcard card for each flashcard", () => {
    const domande = [
      { domanda: "D1?", risposta: "R1" },
      { domanda: "D2?", risposta: "R2" },
    ];

    const flashcard: NotebookLesson["flashcard"] = [
      { fronte: "Fronte", retro: "Retro", tipo: "fatto" },
    ];

    const result = toCardRows(
      { ...BASE_LESSON, domande, flashcard },
      LESSON_ID,
      USER_ID,
    );

    expect(result).toEqual([
      {
        user_id: USER_ID,
        lesson_id: LESSON_ID,
        kind: "review",
        question: "D1?",
        answer: "R1",
        position: 1,
      },
      {
        user_id: USER_ID,
        lesson_id: LESSON_ID,
        kind: "review",
        question: "D2?",
        answer: "R2",
        position: 2,
      },
      {
        user_id: USER_ID,
        lesson_id: LESSON_ID,
        kind: "flashcard",
        question: "Fronte",
        answer: "Retro",
        position: 1,
      },
    ]);
  });
});
