import { LessonsListItem } from "@/lib/types/lessons-list";
import Link from "next/link";

export type LessonsListRowProps = {
  id: string;
  date: string;
  title: string;
  subject: string;
  subject_label: string;
  step: string | null;
};
export default function LessonsListRow({
  id,
  date,
  title,
  subject,
  subject_label,
  step,
}: LessonsListItem) {
  return (
    <Link
      className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      href={""}
    >
      <p className="text-base font-bold">{title}</p>
    </Link>
  );
}
