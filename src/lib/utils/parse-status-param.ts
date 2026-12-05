import { StatusFilter } from "../types/status-filter";

export const parseStatusParam = (
  param: string | string[] | undefined,
): StatusFilter => {
  if (param === undefined || Array.isArray(param)) return null;

  const normalizedParam = param.toLowerCase().trim();

  if (normalizedParam === "done" || normalizedParam === "todo")
    return normalizedParam;

  return null;
};
