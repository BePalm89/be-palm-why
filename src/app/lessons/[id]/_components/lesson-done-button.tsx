"use client";

import { setLessonDone } from "../actions";

export type LessonDoneButtonProps = {
  lessonId: string;
  isDone: boolean;
};

export default function LessonDoneButton({
  lessonId,
  isDone,
}: LessonDoneButtonProps) {
  return (
    <button onClick={() => setLessonDone(lessonId, !isDone)}>
      {isDone ? "Segna come da fare" : "Segna come fatta"}
    </button>
  );
}
