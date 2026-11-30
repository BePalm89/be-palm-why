import { parseSubjectParam } from "./parse-subject-param";

export const parseSubjectQuery = (
  queryParam: string[],
  allowedList: string[],
): { ok: true; subject: string | null } | { ok: false; error: string } => {
  if (queryParam.length === 0) return { ok: true, subject: null };

  if (queryParam.length === 1) {
    const parsedSubject = parseSubjectParam(queryParam[0], allowedList);

    if (parsedSubject === null) {
      return { ok: false, error: "Materia non valida" };
    }

    return { ok: true, subject: parsedSubject };
  }

  return { ok: false, error: "Specifica una sola materia" };
};
