import { createClient } from "@/lib/supabase/server";
import PracticeSectionContent from "./practice-section-content";

export type PracticeSectionProps = {
  id: string;
};

export default async function PracticeSection({ id }: PracticeSectionProps) {
  const { count, error } = await getCardsNumber(id);

  if (error) {
    console.error(`Failed to count questions for lesson ${id}`, error);
    return null;
  }

  if (count === null) {
    console.error(`Question count is null for lesson ${id}`);
    return null;
  }

  if (count === 0) return null;

  return (
    <section className="flex flex-col gap-3 pt-2">
      <h2 className="font-heading text-[22px] leading-[1.2] font-bold">
        Mettiti alla prova
      </h2>
      <p className="text-[15px] leading-[1.45] text-muted">
        Rispondere e spiegare con parole tue è quello che ti fa ricordare la
        lezione.
      </p>
      <PracticeSectionContent count={count} id={id} />
    </section>
  );
}

const getCardsNumber = async (id: string) => {
  const supabase = await createClient();

  const response = await supabase
    .from("cards")
    .select("*", { count: "exact", head: true })
    .eq("lesson_id", id)
    .eq("kind", "review");

  return response;
};
