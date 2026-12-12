import { badgeLabel } from "@/lib/utils/badge-label";
import LabeledBox from "./labeled-box";
import Markdown from "react-markdown";
import LessonDoneButton from "./lesson-done-button";
import { Check } from "lucide-react";
import PracticeSection from "./practice-section";
import { ReactNode } from "react";

export type LessonContentProps = {
  id: string;
  title: string;
  subject: string | null;
  step: number | null;
  mainIdea: string | null;
  body: string;
  kidVersion: string | null;
  isDone: boolean;
  practice?: ReactNode;
};

export default function LessonContent({
  id,
  title,
  subject,
  step,
  mainIdea,
  body,
  kidVersion,
  isDone,
  practice,
}: LessonContentProps) {
  const label = badgeLabel(subject, step);

  return (
    <>
      <article className="flex flex-col gap-4 px-6 pt-2 pb-4">
        {(label || isDone) && (
          <div className="flex items-center gap-2">
            {label && (
              <span
                data-testid="lesson-badge"
                className="self-start rounded-full bg-badge-bg px-2.5 py-1.25 text-[13px] font-bold text-badge-text"
              >
                {label}
              </span>
            )}
            {isDone && (
              <span className="inline-flex items-center gap-1.25 rounded-full bg-done-bg px-2.5 py-1.25 text-[13px] font-bold text-done-text">
                <Check size={14} strokeWidth={3} aria-hidden="true" />
                Fatta
              </span>
            )}
          </div>
        )}

        <h1 className="font-heading text-[32px] leading-[1.1] font-bold">
          {title}
        </h1>
        {mainIdea && (
          <LabeledBox label="L'idea principale" variant="highlight">
            <p className="text-[17px] leading-[1.45] font-bold">{mainIdea}</p>
          </LabeledBox>
        )}
        {body && (
          <div className="flex flex-col gap-4 text-[17px] leading-[1.55] [&_a]:text-accent [&_a]:underline [&_h2]:font-heading [&_h2]:text-[22px] [&_h2]:leading-[1.2] [&_h2]:font-bold [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5">
            <Markdown>{body}</Markdown>
          </div>
        )}
        {kidVersion && (
          <LabeledBox label="Come lo spiegheresti a Luca" variant="dashed">
            <p className="text-[16px] leading-[1.45]">{kidVersion}</p>
          </LabeledBox>
        )}
        {practice}
      </article>

      <footer className="border-line border-t px-5 pt-3.5 pb-7.5">
        <LessonDoneButton lessonId={id} isDone={isDone} />
      </footer>
    </>
  );
}
