export type StepStatus = "done" | "current" | "todo";

export const progressStepStatus = (
  step: number,
  current: number,
): StepStatus => {
  if (step < current) return "done";

  if (step === current) return "current";

  return "todo";
};
