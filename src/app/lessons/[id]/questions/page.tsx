import { Suspense } from "react";
import QuestionsContainer from "./_components/questions-container";

export default function QuestionsPage({
  params,
  searchParams,
}: PageProps<"/lessons/[id]/questions">) {
  return (
    <Suspense fallback={<p>....Caricando</p>}>
      <QuestionsContainer params={params} searchParams={searchParams} />
    </Suspense>
  );
}
