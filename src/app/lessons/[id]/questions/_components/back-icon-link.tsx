"use client";

import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function BackIconLink() {
  const { id } = useParams<{ id: string }>();

  return (
    <Link
      href={`/lessons/${id}`}
      className="flex size-11 items-center justify-center rounded-xl bg-white text-ink"
      aria-label="Torna alla lezione"
    >
      <ChevronLeft size={20} aria-hidden="true" />
    </Link>
  );
}
