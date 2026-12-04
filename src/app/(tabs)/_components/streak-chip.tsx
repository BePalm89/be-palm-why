import { Flame } from "lucide-react";
import { streakLabel } from "../_utils/streak-label";

export type StreakChipProps = {
  streak: number;
};

export default function StreakChip({ streak }: StreakChipProps) {
  const streakChipLabel = streakLabel(streak);
  return (
    <p className="flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-[15px] font-bold">
      <Flame
        size={18}
        strokeWidth={2}
        className="text-accent"
        aria-hidden="true"
      />
      <span className="sr-only">{streak === 0 ? "" : "Serie di"} </span>
      {streakChipLabel}
    </p>
  );
}
