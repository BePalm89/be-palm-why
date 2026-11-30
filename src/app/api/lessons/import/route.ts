import { notebookExportSchema } from "@/lib/notebook/notebook-schema";
import { toRow } from "@/lib/notebook/to-row";
import { supabaseAdmin } from "@/lib/supabase/supabase-admin";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export async function POST(request: NextRequest) {
  const secret = process.env.IMPORT_SECRET;
  const userId = process.env.IMPORT_USER_ID;

  if (!secret) {
    console.error("Manca IMPORT_SECRET");
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }

  const authorization = request.headers.get("authorization");

  const token = `Bearer ${secret}`;

  if (authorization !== token) {
    return NextResponse.json({ error: "Non autorizzata" }, { status: 401 });
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON non valido" }, { status: 400 });
  }

  const parsed = notebookExportSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: z.prettifyError(parsed.error) },
      { status: 400 },
    );
  }

  if (!userId) {
    console.error("Manca IMPORT_USER_ID");
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }

  const rows = parsed.data.lezioni.map((lesson) => toRow(lesson, userId));

  const { data, error } = await supabaseAdmin
    .from("lessons")
    .upsert(rows, { onConflict: "user_id,slug" })
    .select("slug, title");

  if (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }

  return NextResponse.json({ imported: data.length, lessons: data });
}
