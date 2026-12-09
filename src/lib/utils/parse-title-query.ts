export const parseTitleQuery = (
  queryParam: string[],
): { ok: true; title: string | null } | { ok: false; error: string } => {
  if (queryParam.length === 0) return { ok: true, title: null };

  if (queryParam.length === 1) {
    const normalizedParam = queryParam[0].trim();

    if (!normalizedParam) return { ok: true, title: null };

    if (normalizedParam.length > 100) {
      return { ok: false, error: "Il titolo contiene più di 100 caratteri" };
    }

    // Escape dei jolly di LIKE (\ % _) così vengono cercati come testo.
    // "*" NON è gestito: PostgREST lo trasforma in "%" nei filtri like/ilike
    // e non c'è modo di fare l'escape. Una ricerca con "*" fa da jolly:
    // limite accettato (RLS mostra comunque solo le lezioni dell'utente).

    let escaped = "";

    for (const char of normalizedParam) {
      if (char === "%" || char === "_" || char === "\\") {
        escaped += "\\";
      }

      escaped += char;
    }

    return { ok: true, title: `%${escaped}%` };
  }

  return { ok: false, error: "Specifica solo un titolo" };
};
