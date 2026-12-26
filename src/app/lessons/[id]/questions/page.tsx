import { Suspense } from "react";
import QuestionsContainer from "./_components/questions-container";
import QuestionsSkeleton from "./_components/questions-skeleton";

export default function QuestionsPage({
  params,
  searchParams,
}: PageProps<"/lessons/[id]/questions">) {
  return (
    <Suspense fallback={<QuestionsSkeleton />}>
      <QuestionsContainer params={params} searchParams={searchParams} />
    </Suspense>
  );
}
