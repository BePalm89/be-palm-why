import { Suspense } from "react";
import LatestLesson from "./_components/latest-lesson";
import TodayDate from "./_components/today-date";
import LessonCardSkeleton from "./_components/lesson-card-skeleton";
import PathsProgress from "./_components/paths-progress";
import PathsProgressSkeleton from "./_components/paths-progress-skeleton";
import StreakBadge from "./_components/streak-badge";

export default async function TodayPage() {
  return (
    <div className="mb-3">
      <div className="my-4 flex flex-col gap-1">
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="h-[22.5px] w-40 animate-pulse rounded bg-ink/10"
            />
          }
        >
          <TodayDate />
        </Suspense>

        <div className="flex items-center justify-between">
          <h1 className="font-heading text-[30px] leading-[1.1] font-bold">
            Buongiorno, Claudia
          </h1>
          <Suspense
            fallback={
              <div
                aria-hidden="true"
                className="h-[38.5px] w-28 animate-pulse rounded-full bg-ink/10"
              />
            }
          >
            <StreakBadge />
          </Suspense>
        </div>
      </div>
      <div className="flex flex-col gap-3.5">
        <Suspense fallback={<LessonCardSkeleton />}>
          <LatestLesson />
        </Suspense>

        <Suspense fallback={<PathsProgressSkeleton />}>
          <PathsProgress />
        </Suspense>
      </div>
    </div>
  );
}
