import { Suspense } from "react";
import FilterByTitle from "./_components/filter-by-title";
import LessonsList from "./_components/lessons-list";

export default function ReviewPage() {
  return (
    <div className="mb-3 flex flex-col gap-5">
      <div className="mt-4 flex flex-col gap-1">
        <h1 className="font-heading text-[30px] leading-[1.1] font-bold">
          Ripasso
        </h1>
        <p className="text-[15px] text-muted">
          Le tue lezioni, dalla più recente
        </p>
      </div>

      <Suspense>
        <FilterByTitle />
        <LessonsList />
      </Suspense>
    </div>
  );
}
