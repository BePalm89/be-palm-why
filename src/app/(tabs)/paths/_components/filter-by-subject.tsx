import Link from "next/link";
import type { Tables } from "@/lib/supabase/database.types";
import { StatusFilter } from "@/lib/types/status-filter";
import { pathsHref } from "@/lib/utils/paths-href";

type PathOption = Pick<Tables<"paths">, "subject" | "label">;

export type FilterBySubjectProps = {
  paths: PathOption[];
  subjectParam: string | null;
  statusParam: StatusFilter;
};

const chipClassName = (isActive: boolean) =>
  `flex min-h-11 shrink-0 items-center rounded-full px-4 text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
    isActive ? "bg-ink font-bold text-white" : "bg-white text-ink"
  }`;

export default function FilterBySubject({
  paths,
  subjectParam,
  statusParam,
}: FilterBySubjectProps) {
  const isAllActive = subjectParam === null;

  return (
    <nav
      aria-label="Filtra per materia"
      className="flex gap-2 overflow-x-auto pb-2"
    >
      <Link
        href={pathsHref(null, statusParam)}
        aria-current={isAllActive ? "page" : undefined}
        className={chipClassName(isAllActive)}
      >
        Tutte
      </Link>

      {paths.map((path) => {
        const isActive = subjectParam === path.subject;

        const link = pathsHref(path.subject, statusParam);

        return (
          <Link
            key={path.subject}
            href={link}
            aria-current={isActive ? "page" : undefined}
            className={chipClassName(isActive)}
          >
            {path.label}
          </Link>
        );
      })}
    </nav>
  );
}
