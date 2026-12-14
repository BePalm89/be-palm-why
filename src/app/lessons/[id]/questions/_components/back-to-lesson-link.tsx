"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

export default function BackToLessonsLink() {
  const { id } = useParams<{ id: string }>();

  console.log(id);
  return (
    <Link
      href={`/lessons/${id}`}
      className="mt-2 flex min-h-14 items-center justify-center rounded-2xl bg-ink font-bold text-white"
    >
      Torna alla lezione
    </Link>
  );
}
