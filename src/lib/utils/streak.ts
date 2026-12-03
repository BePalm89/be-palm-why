import { Lesson } from "../types/lesson";

export const streak = (
  lessons: Pick<Lesson, "date" | "is_done">[],
  today: string,
): number => {
  if (lessons.length === 0) return 0;

  const oldestLesson = [...lessons].sort((a, b) =>
    a.date.localeCompare(b.date),
  );

  let count = 0;

  if (lessons.some((lesson) => lesson.date === today && lesson.is_done)) {
    count += 1;
  }

  let day = previousDay(today);

  while (day >= oldestLesson[0].date) {
    const hasLesson = lessons.some((lesson) => lesson.date === day);

    const hasDoneLesson = lessons.some(
      (lesson) => lesson.date === day && lesson.is_done,
    );

    if (!hasLesson) {
      day = previousDay(day);
      continue;
    }
    if (!hasDoneLesson) {
      break;
    }
    count += 1;
    day = previousDay(day);
  }

  return count;
};

const previousDay = (date: string): string => {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
};
