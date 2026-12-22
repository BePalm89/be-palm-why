"use client";

import { useEffect, useRef, useState } from "react";

export type LessonAnswerProps = {
  answer: string;
};

export default function LessonAnswer({ answer }: LessonAnswerProps) {
  const [showAnswer, setShowAnswer] = useState<boolean>(false);
  const answerBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showAnswer) answerBoxRef.current?.focus();
  }, [showAnswer]);

  return (
    <div className="flex flex-col">
      {!showAnswer ? (
        <button
          type="button"
          onClick={() => setShowAnswer(true)}
          className="min-h-12 rounded-2xl border-2 border-ink bg-white text-[16px] font-bold text-ink"
        >
          Mostra la risposta
        </button>
      ) : (
        <div
          ref={answerBoxRef}
          tabIndex={-1}
          className="flex flex-col gap-1.5 rounded-2xl border-2 border-answer bg-white px-4 py-3.5"
        >
          <h2 className="text-[13px] font-bold tracking-[0.06em] text-answer uppercase">
            La risposta della lezione
          </h2>
          <p className="text-[16px] leading-[1.45]">{answer}</p>
        </div>
      )}
    </div>
  );
}
