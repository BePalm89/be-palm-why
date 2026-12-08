import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { parseSubjectQuery } from "@/lib/utils/parse-subject-query";
import { LessonsListItem } from "@/lib/types/lessons-list";

export async function GET(request: NextRequest) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getClaims();

  const isLoggedIn = Boolean(data?.claims);

  if (!isLoggedIn) {
    return NextResponse.json({ error: "Non autenticata" }, { status: 401 });
  }

  const subject = request.nextUrl.searchParams.getAll("subject");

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

  let query = supabase
    .from("lessons")
    .select("id, date, subject, step, title, subject_label")
    .order("date", { ascending: false });

  if (subjectFilter !== null) {
    query = query.eq("subject", subjectFilter);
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
