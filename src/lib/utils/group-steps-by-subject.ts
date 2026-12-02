import type { Lesson } from "@/lib/types/lesson";

type LessonItem = Pick<Lesson, "subject" | "step" | "is_done">;

export const groupStepsBySubject = (
  lessons: LessonItem[],
): Record<string, Pick<Lesson, "step" | "is_done">[]> => {
  const result: Record<string, Pick<Lesson, "step" | "is_done">[]> = {};
  console.log(lessons);

  for (const lesson of lessons) {
    if (!Object.hasOwn(result, lesson.subject)) {
      result[lesson.subject] = [];
    }

    result[lesson.subject].push({ step: lesson.step, is_done: lesson.is_done });
  }

  return result;
};
