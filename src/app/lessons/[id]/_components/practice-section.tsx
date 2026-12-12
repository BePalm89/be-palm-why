import { createClient } from "@/lib/supabase/server";

export type PracticeSectionProps = {
  id: string;
};

export default async function PracticeSection({ id }: PracticeSectionProps) {
  const { count, error } = await getCardsNumber(id);

  console.log(count);

  return (
    <div>
      <h2 className="font-heading text-[28px] leading-[1.15] font-bold">
        Mettiti alla prova
      </h2>
      <p className="text-[15px] text-muted">
        Rispondere e spiegare con parole tue è quello che ti fa ricordare la
        lezione.
      </p>
    </div>
  );
}

const getCardsNumber = async (id: string) => {
  const supabase = await createClient();

  const response = await supabase
    .from("cards")
    .select("*", { count: "exact", head: true })
    .eq("lesson_id", id)
    .eq("kind", "review");

  console.log(response);

  return response;
};
