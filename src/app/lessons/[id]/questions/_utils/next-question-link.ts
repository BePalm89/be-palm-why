export type QuestionLink = {
  href: string;
  label: string;
};
export const nextQuestionLink = (
  lessonId: string,
  current: number,
  total: number,
): QuestionLink => {
  if (current >= total)
    return { href: `/lessons/${lessonId}`, label: "Torna alla lezione" };

  return {
    href: `/lessons/${lessonId}/questions?n=${current + 1}`,
    label: "Prossima domanda",
  };
};
