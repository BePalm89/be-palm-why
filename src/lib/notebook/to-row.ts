import { TablesInsert } from "../supabase/database.types";
import type { NotebookLesson } from "./notebook-schema";

export function toRow(
  lesson: NotebookLesson,
  userId: string,
): TablesInsert<"lessons"> {
  return {
    user_id: userId,
    slug: lesson.id,
    date: lesson.data,
    subject: lesson.materia,
    subject_label: lesson.materia_nome,
    step: lesson.tappa,
    type: lesson.tipo,
    title: lesson.titolo,
    main_idea: lesson.idea_principale ?? null,
    body: lesson.testo,
    kid_version: lesson.bambino?.trim() || null,
    fun_facts: lesson.curiosita,
    next_step: lesson.prossima_tappa ?? null,
    note: lesson.nota ?? null,
    deep_dive: lesson.approfondimento ?? null,
  };
}
