import { Tables } from "@/lib/supabase/database.types";
import { StatusFilter } from "@/lib/types/status-filter";
import FilterBySubject from "./filter-by-subject";
import FilterByStatus from "./filter-by-status";

type PathOption = Pick<Tables<"paths">, "subject" | "label">;

export type FiltersProps = {
  paths: PathOption[];
  subjectParam: string | null;
  statusParam: StatusFilter;
};

export default function Filters({
  paths,
  subjectParam,
  statusParam,
}: FiltersProps) {
  return (
    <div className="flex flex-col gap-2">
      <FilterBySubject
        paths={paths}
        subjectParam={subjectParam}
        statusParam={statusParam}
      />
      <FilterByStatus subjectParam={subjectParam} statusParam={statusParam} />
    </div>
  );
}
