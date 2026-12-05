import { createClient } from "@/lib/supabase/server";
import { toMadridDate } from "@/lib/utils/date";
import { streak } from "@/lib/utils/streak";
import StreakChip from "./streak-chip";
import { hasPendingLessonToday } from "@/lib/utils/has-pending-lesson-today";

export default async function StreakBadge() {
  const { data, error } = await getLessonDateAndIsDone();

  if (error) return null;

  const today = toMadridDate(new Date());

  const streakNumber = streak(data, today);

  const waitingForToday = hasPendingLessonToday(data, today);

  return <StreakChip streak={streakNumber} waitingForToday={waitingForToday} />;
}

const getLessonDateAndIsDone = async () => {
  const supabase = await createClient();

  const response = await supabase.from("lessons").select("date, is_done");

  return response;
};
