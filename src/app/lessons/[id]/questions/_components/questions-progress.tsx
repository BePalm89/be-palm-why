import { progressStepStatus, StepStatus } from "../_utils/progress-step-status";

export type QuestionProgressProps = {
  total: number;
  current: number;
};

const STATUS_CLASS: Record<StepStatus, string> = {
  done: "bg-progress-done",
  current: "bg-ink",
  todo: "bg-progress-todo",
};

export default function QuestionsProgress({
  total,
  current,
}: QuestionProgressProps) {
  const questions = Array.from({ length: total });

  return (
    <div className="flex gap-1.5 px-5" aria-hidden="true">
      {questions.map((_, index) => {
        const status = progressStepStatus(index + 1, current);
        return (
          <div
            key={index}
            className={`h-1.5 flex-1 rounded-full ${STATUS_CLASS[status]}`}
            data-status={status}
          />
        );
      })}
    </div>
  );
}
