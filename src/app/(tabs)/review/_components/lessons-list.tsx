"use client";

import { useEffect, useState } from "react";
import type { LessonsListItem } from "@/lib/types/lessons-list";
import { CircleAlert, Repeat, SearchX } from "lucide-react";
import LessonsListRow from "./lessons-list-row";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function LessonsList() {
  const [lessons, setLessons] = useState<LessonsListItem[]>([]);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const searchParams = useSearchParams();
  const title = searchParams.get("title");

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const loadLessons = async () => {
      try {
        const url = title ? `?title=${encodeURIComponent(title)}` : "";
        setHasError(false);
        setIsLoading(true);
        const response = await fetch(`/api/lessons${url}`, { signal });
        if (!response.ok) {
          setHasError(true);
          return;
        }
        const data = await response.json();
        setLessons(data);
      } catch {
        if (!signal.aborted) {
          setHasError(true);
        }
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadLessons();
    return () => {
      controller.abort();
    };
  }, [title]);

  if (isLoading)
    return (
      <div role="status" className="animate-pulse">
        <span className="sr-only">Caricamento delle lezioni…</span>
        <ul
          aria-hidden="true"
          className="divide-y divide-track rounded-[20px] bg-white px-4.5"
        >
          {Array.from({ length: 4 }, (_, i) => (
            <li
              key={i}
              className="flex min-h-18 flex-col justify-center gap-2.5 py-3.5"
            >
              <div className="h-3.5 w-3/4 rounded-full bg-ink/10" />
              <div className="h-3 w-2/5 rounded-full bg-ink/5" />
            </li>
          ))}
        </ul>
      </div>
    );

  if (hasError)
    return (
      <div
        role="alert"
        className="flex flex-col items-start gap-2.5 rounded-[20px] bg-white px-5 py-6"
      >
        <CircleAlert size={28} aria-hidden="true" className="text-accent" />
        <h2 className="text-xl font-bold">Non riesco a caricare le lezioni</h2>
        <p className="text-[15px] leading-normal text-muted">
          Controlla la connessione e riprova tra poco.
        </p>
      </div>
    );

  if (lessons.length === 0 && !title)
    return (
      <div className="flex flex-col items-start gap-2.5 rounded-[20px] bg-white px-5 py-6">
        <Repeat size={28} aria-hidden="true" className="text-muted" />
        <h2 className="text-xl font-bold">Ancora niente da ripassare</h2>
        <p className="text-[15px] leading-normal text-muted">
          Le lezioni che ricevi compariranno qui, dalla più recente.
        </p>
        <Link
          href="/"
          className="mt-1 flex min-h-11 items-center text-[15px] font-bold text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Vai alla lezione di oggi
        </Link>
      </div>
    );

  if (lessons.length === 0 && title)
    return (
      <div className="flex flex-col items-start gap-2.5 rounded-[20px] bg-white px-5 py-6">
        <SearchX size={28} aria-hidden="true" className="text-muted" />
        <h2 className="text-xl font-bold">Nessuna lezione con «{title}»</h2>
        <p className="text-[15px] leading-normal text-muted">
          Prova con un&apos;altra parola o con una parte del titolo.
        </p>
      </div>
    );

  return (
    <div className="rounded-[20px] bg-white px-4.5">
      <ul className="divide-y divide-track">
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            <LessonsListRow {...lesson} />
          </li>
        ))}
      </ul>
    </div>
  );
}
