import { Suspense } from "react";
import BackIconLink from "./back-icon-link";

export default function QuestionsSkeleton() {
  return (
    <div className="flex-1 bg-paper">
      <div className="mx-auto flex w-full max-w-md flex-col">
        <header className="flex items-center justify-between px-5 pt-5 pb-2">
          <Suspense fallback={<div className="size-11 rounded-xl bg-ink/10" />}>
            <BackIconLink />
          </Suspense>
          <div className="h-5 w-32 animate-pulse rounded-full bg-ink/10" />
          <div className="size-11" aria-hidden="true" />
        </header>

        <div role="status" className="flex animate-pulse flex-col">
          <span className="sr-only">Caricamento della domanda</span>

          <div className="mx-5 h-1.5 rounded-full bg-ink/10" />

          <div className="flex flex-col gap-3.5 px-5 pt-5 pb-3">
            <div className="flex flex-col gap-2.5 rounded-3xl bg-white p-5">
              <div className="h-7 w-28 rounded-full bg-ink/10" />
              <div className="h-6 w-full rounded-lg bg-ink/10" />
              <div className="h-6 w-3/5 rounded-lg bg-ink/10" />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="h-4 w-28 rounded-full bg-ink/10" />
              <div className="h-24 rounded-2xl bg-ink/10" />
            </div>

            <div className="h-12 rounded-2xl bg-ink/10" />
            <div className="h-12.5 rounded-[14px] bg-ink/10" />
          </div>
        </div>
      </div>
    </div>
  );
}
