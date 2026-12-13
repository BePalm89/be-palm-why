import { ChevronLeft } from "lucide-react";
import Link from "next/link";

type QuestionsHeaderProps = {
  id: string;
  totalNumberQuestion: number;
  currentQuestion: number;
};

export default function QuestionsHeader({
  id,
  totalNumberQuestion,
  currentQuestion,
}: QuestionsHeaderProps) {
  return (
    <header className="flex items-center justify-between px-5 pt-5 pb-2">
      <Link
        href={`/lessons/${id}`}
        className="flex size-11 items-center justify-center rounded-xl bg-paper text-ink"
        aria-label="Torna alla lezione"
      >
        <ChevronLeft size={20} aria-hidden="true" />
      </Link>
      <p className="text-[16px] font-bold">
        Domanda {currentQuestion} di {totalNumberQuestion}
      </p>
      <div className="size-11" aria-hidden="true" />
    </header>
  );
}
