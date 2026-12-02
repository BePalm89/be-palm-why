"use server";

import { createClient } from "@/lib/supabase/server";
import { isValidLessonId } from "@/lib/utils/lesson-id";
import { revalidatePath } from "next/cache";

export async function setLessonDone(lessonId: string, done: boolean) {
  const isValid = isValidLessonId(lessonId);

  if (!isValid) {
    return {
      error: "L'ID della lezione non è valido",
    };
  }

  if (typeof done !== "boolean") {
    return {
      error: "Il valore di done non è un booleano",
    };
  }

  const supabase = await createClient();

  const { error } = await supabase
    .from("lessons")
    .update({ is_done: done })
    .eq("id", lessonId);

  if (error) {
    console.error(error);
    return {
      error: "Non sono riuscita a salvare. Riprova.",
    };
  }

  revalidatePath(`/lessons/${lessonId}`);
  revalidatePath("/");
  revalidatePath("/paths");
}
