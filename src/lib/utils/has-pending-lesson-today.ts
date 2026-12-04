import { Lesson } from "../types/lesson";

export const hasPendingLessonToday = (
  lessons: Pick<Lesson, "date" | "is_done">[],
  today: string,
): boolean => {
  const todayLessons = lessons.filter((lesson) => lesson.date === today);

  if (todayLessons.length === 0) return false;

  return todayLessons.every((lesson) => !lesson.is_done);
};
