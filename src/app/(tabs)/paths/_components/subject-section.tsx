import CollapsibleLessonList from "./collapsible-lesson-list";
import type { Lesson } from "@/lib/types/lesson";

export type LessonItem = Pick<
  Lesson,
  "id" | "step" | "title" | "date" | "is_done"
>;

export type SubjectSectionProps = {
  color: string | null;
  labelSubject: string;
  lessons: LessonItem[];
  totalStep: number;
  stepDone: number;
  emptyMessage: string;
};

export default function SubjectSection({
  color,
  labelSubject,
  lessons,
  totalStep,
  stepDone,
  emptyMessage,
}: SubjectSectionProps) {
  const screenReaderProgressLabel =
    stepDone === 1
      ? `${stepDone} tappa fatta su ${totalStep}`
      : `${stepDone} tappe fatte su ${totalStep}`;

  return (
    <section className="flex flex-col gap-2.5">
      <div className="flex items-baseline justify-between">
        <h2 className="flex items-center gap-2 font-heading text-xl font-bold">
          <span
            aria-hidden="true"
            className="size-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: color ?? "var(--color-ink)" }}
          />
          {labelSubject}
        </h2>
        <p className="sr-only">{screenReaderProgressLabel}</p>
        <p className="text-sm text-muted" aria-hidden="true">
          {stepDone} / {totalStep}
        </p>
      </div>

      {lessons.length ? (
        <CollapsibleLessonList lessons={lessons} color={color} />
      ) : (
        <p className="rounded-[20px] bg-white px-4.5 py-4 text-[15px] text-muted">
          {emptyMessage}
        </p>
      )}
    </section>
  );
}
