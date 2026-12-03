"use client";

import { useOptimistic, useState, useTransition } from "react";
import { setLessonDone } from "../actions";
import { CircleCheck, RotateCcw } from "lucide-react";

export type LessonDoneButtonProps = {
  lessonId: string;
  isDone: boolean;
};

const base =
  "flex min-h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl text-[17px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-disabled:cursor-not-allowed aria-disabled:opacity-60";

export default function LessonDoneButton({
  lessonId,
  isDone,
}: LessonDoneButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [optimisticIsDone, setOptimisticIsDone] = useOptimistic(isDone);

  const variant = optimisticIsDone
    ? "border-2 border-ink bg-white text-ink"
    : "bg-ink text-white";

  const handleClick = () => {
    if (isPending) return;
    setError(null);
    startTransition(async () => {
      setOptimisticIsDone(!isDone);
      const result = await setLessonDone(lessonId, !isDone);
      if (result?.error) {
        setError(result.error);
      }
    });
  };

  return (
    <>
      <button
        className={`${base} ${variant}`}
        onClick={handleClick}
        aria-disabled={isPending}
      >
        {optimisticIsDone ? (
          <RotateCcw size={22} aria-hidden="true" />
        ) : (
          <CircleCheck size={22} aria-hidden="true" />
        )}
        {optimisticIsDone ? "Segna come da fare" : "Segna come fatta"}
      </button>
      {error && (
        <p
          role="alert"
          className="mt-3 text-center text-[15px] font-bold text-accent"
        >
          {error}
        </p>
      )}
    </>
  );
}
