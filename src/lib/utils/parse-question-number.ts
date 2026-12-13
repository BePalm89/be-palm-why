export const parseQuestionNumber = (
  param: string | string[] | undefined,
): number | null => {
  if (param === undefined) return 1;

  if (Array.isArray(param)) return null;

  const normalizedParam = param.trim();

  if (normalizedParam === "") return 1;

  const numberParam = Number(normalizedParam);

  if (numberParam >= 1 && Number.isInteger(numberParam)) return numberParam;

  return null;
};
