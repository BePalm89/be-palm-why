import { Flame } from "lucide-react";
import { streakLabel } from "../_utils/streak-label";

export type StreakChipProps = {
  streak: number;
  waitingForToday: boolean;
};

export default function StreakChip({
  streak,
  waitingForToday,
}: StreakChipProps) {
  const streakChipLabel = streakLabel(streak);

  const isFlameOff = streak === 0 || waitingForToday;
  return (
    <p className="flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-[15px] font-bold">
      <Flame
        size={18}
        strokeWidth={2}
        className={isFlameOff ? "text-pending" : "text-accent"}
        fill={isFlameOff ? "none" : "currentColor"}
        aria-hidden="true"
      />
      <span className="sr-only">{streak === 0 ? "" : "Serie di"} </span>
      {streakChipLabel}
      {streak > 0 && waitingForToday && (
        <span className="sr-only">, aspetta la lezione di oggi</span>
      )}
    </p>
  );
}
