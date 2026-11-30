import { readFile } from "node:fs/promises";
import { z } from "zod";
import { toRow } from "@/lib/notebook/to-row";
import { notebookExportSchema } from "@/lib/notebook/notebook-schema";
import { supabaseAdmin } from "@/lib/supabase/supabase-admin";

async function main() {
  const filePath = process.argv[2];
  const userId = process.env.IMPORT_USER_ID;

  if (!filePath) {
    throw new Error("Uso: npm run import:lessons -- data/lezioni.json");
  }
  if (!userId) {
    throw new Error("Manca IMPORT_USER_ID in .env.local");
  }

  // 1. Leggi e valida
  const raw = JSON.parse(await readFile(filePath, "utf-8"));
  const parsed = notebookExportSchema.safeParse(raw);

  if (!parsed.success) {
    console.error("Il JSON non ha il formato atteso:\n");
    console.error(z.prettifyError(parsed.error));
    process.exit(1);
  }

  // 2. Trasforma
  const rows = parsed.data.lezioni.map((lesson) => toRow(lesson, userId));

  // 3. Inserisci o aggiorna
  const { data, error } = await supabaseAdmin
    .from("lessons")
    .upsert(rows, { onConflict: "user_id,slug" })
    .select("slug, title");

  if (error) throw error;

  console.log(`Importate ${data.length} lezioni:`);
  for (const row of data) {
    console.log(`  ✓ ${row.slug} — ${row.title}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
