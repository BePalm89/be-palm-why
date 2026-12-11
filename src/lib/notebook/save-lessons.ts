import type { PostgrestError } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/lib/supabase/supabase-admin";
import type { NotebookLesson } from "./notebook-schema";
import { toRow } from "./to-row";
import { toCardRows } from "./to-card-rows";
import type { TablesInsert } from "@/lib/supabase/database.types";

type SaveLessonsResult =
  | { ok: true; lessons: { id: string; slug: string; title: string }[] }
  | { ok: false; error: PostgrestError | string };

export async function saveLessons(
  lessons: NotebookLesson[],
  userId: string,
): Promise<SaveLessonsResult> {
  const rows = lessons.map((lesson) => toRow(lesson, userId));

  const { data, error } = await supabaseAdmin
    .from("lessons")
    .upsert(rows, { onConflict: "user_id,slug" })
    .select("id, slug, title");

  if (error) return { ok: false, error };

  const mapSlugId = new Map<string, string>(
    data.map((row) => [row.slug, row.id]),
  );

  const cards: TablesInsert<"cards">[] = [];

  for (const lesson of lessons) {
    const lessonId = mapSlugId.get(lesson.id);
    if (!lessonId) {
      return { ok: false, error: `Lesson id not found: ${lesson.id}` };
    }
    cards.push(...toCardRows(lesson, lessonId, userId));
  }

  const { error: cardError } = await supabaseAdmin
    .from("cards")
    .upsert(cards, { onConflict: "lesson_id,kind,question" });

  if (cardError) return { ok: false, error: cardError };

  return { ok: true, lessons: data };
}
