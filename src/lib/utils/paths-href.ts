import { Status } from "./parse-status-param";

export const pathsHref = (
  paramSubject: string | null,
  paramStatus: Status,
): string => {
  const baseUrl = "/paths";

  if (paramSubject === null && paramStatus === null) return baseUrl;

  if (paramStatus === null && paramSubject !== null)
    return `${baseUrl}?subject=${encodeURIComponent(paramSubject)}`;

  if (paramSubject === null) return `${baseUrl}?status=${paramStatus}`;

  return `${baseUrl}?subject=${encodeURIComponent(paramSubject)}&status=${paramStatus}`;
};
