import { ChevronRight, ListChecks } from "lucide-react";
import Link from "next/link";
import { questionsLabel } from "../_utils/questions-label";

export type PracticeSectionContentProps = {
  count: number;
  id: string;
};

export default function PracticeSectionContent({
  count,
  id,
}: PracticeSectionContentProps) {
  const label = questionsLabel(count);

  return (
    <Link
      href={`/lessons/${id}/questions`}
      className="flex min-h-11 items-center gap-3.5 rounded-[20px] bg-paper px-4.5 py-4 text-ink no-underline"
    >
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-done-bg text-done-text">
        <ListChecks size={22} strokeWidth={2.5} aria-hidden="true" />
      </div>
      <div className="flex grow flex-col gap-0.5">
        <div className="text-[16px] font-bold">Rispondi alle domande</div>
        <div className="text-[14px] text-muted">{label}</div>
      </div>
      <ChevronRight size={20} className="text-muted" aria-hidden="true" />
    </Link>
  );
}
