export type Status = "done" | "todo" | null;

export const parseStatusParam = (
  param: string | string[] | undefined,
): Status => {
  if (param === undefined || Array.isArray(param)) return null;

  const normalizedParam = param.toLowerCase().trim();

  if (normalizedParam === "done" || normalizedParam === "todo")
    return normalizedParam;

  return null;
};
