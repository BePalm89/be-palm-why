import { TablesInsert } from "../supabase/database.types";
import type { NotebookLesson } from "./notebook-schema";

export function toCardRows(
  lesson: NotebookLesson,
  lessonId: string,
  userId: string,
): TablesInsert<"cards">[] {
  const reviews = lesson.domande.map((item) => ({
    user_id: userId,
    lesson_id: lessonId,
    kind: "review",
    question: item.domanda,
    answer: item.risposta,
  }));

  const flashcards = lesson.flashcard.map((item) => ({
    user_id: userId,
    lesson_id: lessonId,
    kind: "flashcard",
    question: item.fronte,
    answer: item.retro,
  }));

  return [...reviews, ...flashcards];
}
