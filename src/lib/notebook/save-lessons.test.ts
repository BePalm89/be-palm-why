import { describe, it, expect, vi, beforeEach } from "vitest";
import { saveLessons } from "./save-lessons";
import type { NotebookLesson } from "./notebook-schema";

const lessonsUpsert = vi.fn();
const cardsUpsert = vi.fn();

vi.mock("@/lib/supabase/supabase-admin", () => ({
  supabaseAdmin: {
    from: (table: string) =>
      table === "lessons" ? { upsert: lessonsUpsert } : { upsert: cardsUpsert },
  },
}));

const USER_ID = "user-1";

const LESSON: NotebookLesson = {
  id: "lesson-1",
  data: "2026-11-30",
  materia: "fisica",
  materia_nome: "Fisica",
  tappa: 1,
  tipo: "lezione",
  titolo: "Le leve",
  testo: "Le leve sono macchine semplici.",
  curiosita: [],
  domande: [{ domanda: "Cos'è una leva?", risposta: "Una macchina semplice" }],
  flashcard: [],
};

type DbResult = { data: unknown; error: unknown };

function mockLessonsUpsert(
  result: DbResult = {
    data: [{ id: "uuid-1", slug: "lesson-1", title: "Le leve" }],
    error: null,
  },
) {
  lessonsUpsert.mockReturnValue({ select: () => Promise.resolve(result) });
}

function mockCardsUpsert(error: unknown = null) {
  cardsUpsert.mockResolvedValue({ error });
}

describe("saveLessons", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockLessonsUpsert();
    mockCardsUpsert();
  });

  it("returns error when the upsert from lessons fails", async () => {
    mockLessonsUpsert({ data: null, error: { message: "boom" } });

    const result = await saveLessons([LESSON], USER_ID);

    expect(result).toEqual({ ok: false, error: { message: "boom" } });
    expect(lessonsUpsert).toHaveBeenCalled();
    expect(cardsUpsert).not.toHaveBeenCalled();
  });

  it("returns error when the upsert from cards fails", async () => {
    mockCardsUpsert({ message: "boom" });

    const result = await saveLessons([LESSON], USER_ID);

    expect(result).toEqual({ ok: false, error: { message: "boom" } });
    expect(lessonsUpsert).toHaveBeenCalledWith(
      [expect.objectContaining({ user_id: "user-1", slug: "lesson-1" })],
      { onConflict: "user_id,slug" },
    );
    expect(cardsUpsert).toHaveBeenCalled();
  });

  it("returns 'id not found' when the lesson id is not in the map", async () => {
    mockLessonsUpsert({
      data: [{ id: "uuid-1", slug: "lesson-2", title: "Le leve" }],
      error: null,
    });

    const result = await saveLessons([LESSON], USER_ID);

    expect(result).toEqual({
      ok: false,
      error: "Lesson id not found: lesson-1",
    });

    expect(lessonsUpsert).toHaveBeenCalledWith(
      [expect.objectContaining({ user_id: "user-1", slug: "lesson-1" })],
      { onConflict: "user_id,slug" },
    );
    expect(cardsUpsert).not.toHaveBeenCalled();
  });

  it("returns ok true when everything is correct", async () => {
    const result = await saveLessons([LESSON], USER_ID);

    expect(result).toEqual({
      ok: true,
      lessons: [{ id: "uuid-1", slug: LESSON.id, title: LESSON.titolo }],
    });
    expect(lessonsUpsert).toHaveBeenCalledWith(
      [expect.objectContaining({ user_id: "user-1", slug: "lesson-1" })],
      { onConflict: "user_id,slug" },
    );

    expect(cardsUpsert).toHaveBeenCalledWith(
      [
        expect.objectContaining({
          question: "Cos'è una leva?",
          answer: "Una macchina semplice",
          kind: "review",
          lesson_id: "uuid-1",
        }),
      ],
      { onConflict: "lesson_id,kind,question" },
    );
  });
});
