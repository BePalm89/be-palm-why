import { readFile } from "node:fs/promises";
import { z } from "zod";
import { notebookExportSchema } from "@/lib/notebook/notebook-schema";
import { saveLessons } from "@/lib/notebook/save-lessons";

async function main() {
  const filePath = process.argv[2];
  const userId = process.env.IMPORT_USER_ID;

  if (!filePath) {
    throw new Error("Uso: npm run import:lessons -- data/lezioni.json");
  }
  if (!userId) {
    throw new Error("Manca IMPORT_USER_ID in .env.local");
  }

  const raw = JSON.parse(await readFile(filePath, "utf-8"));
  const parsed = notebookExportSchema.safeParse(raw);

  if (!parsed.success) {
    console.error("Il JSON non ha il formato atteso:\n");
    console.error(z.prettifyError(parsed.error));
    process.exit(1);
  }

  const saveLessonsResult = await saveLessons(parsed.data.lezioni, userId);

  if (!saveLessonsResult.ok) throw saveLessonsResult.error;

  const { lessons } = saveLessonsResult;

  console.log(`Importate ${lessons.length} lezioni:`);
  for (const row of lessons) {
    console.log(`  ✓ ${row.slug} — ${row.title}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
