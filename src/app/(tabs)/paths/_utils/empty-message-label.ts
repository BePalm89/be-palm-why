import { StatusFilter } from "@/lib/types/status-filter";

export const emptyMessageLabel = (
  statusParam: StatusFilter,
  lessonsLength: number,
): string => {
  if (lessonsLength === 0 || statusParam === null)
    return "Non hai ancora nessuna lezione per questo percorso";

  if (statusParam === "todo")
    return "Hai fatto tutte le lezioni di questo percorso 🎉";

  return "Nessuna lezione fatta in questo percorso";
};
