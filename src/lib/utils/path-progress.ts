import type { Lesson } from "../types/lesson";

export const pathProgress = (
  totalSteps: number,
  steps: Pick<Lesson, "step" | "is_done">[],
): { done: number; percent: number | null } => {
  const doneSteps = steps
    .filter((step) => step.step !== null)
    .filter((s) => s.is_done)
    .map((step) => step.step);

  const uniqueSteps = new Set(doneSteps);

  const done = uniqueSteps.size;
  if (done > totalSteps) return { done, percent: null };

  const percent = Math.floor((done / totalSteps) * 100);
  return { done, percent };
};
