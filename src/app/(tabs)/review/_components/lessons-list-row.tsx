import { LessonsListItem } from "@/lib/types/lessons-list";
import { badgeLabel } from "@/lib/utils/badge-label";
import { formatDayMonth } from "@/lib/utils/date";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function LessonsListRow({
  id,
  date,
  title,
  subject,
  subject_label,
  step,
  color,
}: LessonsListItem) {
  const label = badgeLabel(subject_label, step);

  const badgeColor = color ?? "var(--color-ink)";

  const formattedDate = formatDayMonth(date);

  return (
    <Link
      href={`/lessons/${id}`}
      className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <div className="flex min-h-18 items-center gap-3.5 py-3">
        <div className="flex min-w-0 grow flex-col gap-1.5">
          <p className="text-base leading-snug font-bold">{title}</p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
            {label && (
              <span
                data-testid="lesson-badge"
                className="rounded-full px-2.5 py-1.25 text-[13px] leading-none font-bold"
                style={{
                  color: badgeColor,
                  backgroundColor: `color-mix(in srgb, ${badgeColor} 14%, white)`,
                }}
              >
                {label}
              </span>
            )}{" "}
            <time dateTime={date}>{formattedDate}</time>
          </p>
        </div>
        <ChevronRight
          size={20}
          aria-hidden="true"
          className="shrink-0 text-muted"
        />
      </div>
    </Link>
  );
}
