import { StatusFilter } from "@/lib/types/status-filter";
import { pathsHref } from "@/lib/utils/paths-href";
import Link from "next/link";

export type FilterByStatusProps = {
  subjectParam: string | null;
  statusParam: StatusFilter;
};

const statusOptions: { value: StatusFilter; label: string }[] = [
  { value: null, label: "Tutte" },
  { value: "todo", label: "Da fare" },
  { value: "done", label: "Fatte" },
];

export default function FilterByStatus({
  subjectParam,
  statusParam,
}: FilterByStatusProps) {
  return (
    <nav
      aria-label="Filtra per stato"
      className="flex rounded-full bg-white p-1"
    >
      {statusOptions.map((option) => {
        const isActive = statusParam === option.value;

        const link = pathsHref(subjectParam, option.value);

        return (
          <Link
            key={option.label}
            href={link}
            aria-current={isActive ? "page" : undefined}
            className={`flex min-h-11 flex-1 items-center justify-center rounded-full text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              isActive ? "bg-ink font-bold text-white" : "text-ink"
            }`}
          >
            {option.label}
          </Link>
        );
      })}
    </nav>
  );
}
