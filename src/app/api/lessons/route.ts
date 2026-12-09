import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { parseSubjectQuery } from "@/lib/utils/parse-subject-query";
import { LessonsListItem } from "@/lib/types/lessons-list";
import { parseTitleQuery } from "@/lib/utils/parse-title-query";

export async function GET(request: NextRequest) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getClaims();

  const isLoggedIn = Boolean(data?.claims);

  if (!isLoggedIn) {
    return NextResponse.json({ error: "Non autenticata" }, { status: 401 });
  }

  const title = request.nextUrl.searchParams.getAll("title");
  const subject = request.nextUrl.searchParams.getAll("subject");

  const parsedTitle = parseTitleQuery(title);

  if (!parsedTitle.ok) {
    return NextResponse.json({ error: parsedTitle.error }, { status: 400 });
  }

  const pathsResponse = await supabase.from("paths").select("subject, color");

  if (pathsResponse.error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }

  const allowList = pathsResponse.data.map((path) => path.subject);

  const mapSubjectColor = new Map<string, string | null>(
    pathsResponse.data.map((path) => [path.subject, path.color]),
  );

  const parsedSubject = parseSubjectQuery(subject, allowList);

  if (!parsedSubject.ok) {
    return NextResponse.json({ error: parsedSubject.error }, { status: 400 });
  }

  const subjectFilter = parsedSubject.subject;
  const titleFilter = parsedTitle.title;

  let query = supabase
    .from("lessons")
    .select("id, date, subject, step, title, subject_label")
    .order("date", { ascending: false });

  if (subjectFilter !== null) {
    query = query.eq("subject", subjectFilter);
  }

  if (titleFilter !== null) {
    query = query.ilike("title", titleFilter);
  }

  const { data: lessons, error } = await query;

  if (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }

  const mapLessonWithColor: LessonsListItem[] = lessons.map((lesson) => {
    return { ...lesson, color: mapSubjectColor.get(lesson.subject) ?? null };
  });

  return NextResponse.json<LessonsListItem[]>(mapLessonWithColor);
}
