"use client";

import { useEffect, useState } from "react";
import type { LessonsListItem } from "@/lib/types/lessons-list";

export default function LessonsList() {
  const [lessons, setLessons] = useState<LessonsListItem[]>([]);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadLessons = async () => {
      try {
        const response = await fetch("/api/lessons");
        if (!response.ok) {
          setHasError(true);
          return;
        }
        const data = await response.json();
        setLessons(data);
      } catch (error) {
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadLessons();
  }, []);

  if (isLoading) return <p>Caricando</p>;

  if (hasError) return <p>Errore nel caricar dei dati</p>;

  if (lessons.length === 0) return <p>Ancora niente da ripassare</p>;

  return (
    <div>
      <ul>
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            <p>{lesson.title}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
