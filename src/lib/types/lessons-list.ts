import type { Tables } from "@/lib/supabase/database.types";

export type LessonsListItem = Pick<
  Tables<"lessons">,
  "id" | "date" | "subject" | "subject_label" | "step" | "title"
> &
  Pick<Tables<"paths">, "color">;
