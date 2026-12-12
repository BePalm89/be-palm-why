import { createClient } from "@/lib/supabase/server";
import QuestionsHeader from "./questions-header";

type QuestionsContainerProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function QuestionsContainer({
  params,
}: QuestionsContainerProps) {
  const { id } = await params;

  const { data, error } = await getQuestions(id);

  console.log(data);

  if (error) throw error;

  if (!data) return null; // to check

  if (data?.length === 0) return null; // to check

  return (
    <div className="flex-1 bg-white">
      <div className="mx-auto flex w-full max-w-md flex-col">
        <QuestionsHeader id={id} count={data.length} />
        <main></main>
      </div>
    </div>
  );
}

const getQuestions = async (id: string) => {
  const supabase = await createClient();

  const response = await supabase
    .from("cards")
    .select("*")
    .eq("lesson_id", id)
    .eq("kind", "review");

  return response;
};
