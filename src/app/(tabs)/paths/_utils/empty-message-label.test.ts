import { describe, it, expect } from "vitest";
import { emptyMessageLabel } from "./empty-message-label";
import { StatusFilter } from "@/lib/types/status-filter";

type Case = {
  statusParam: StatusFilter;
  lessonsLength: number;
  expected: string;
};

const cases: Case[] = [
  {
    statusParam: null,
    lessonsLength: 0,
    expected: "Non hai ancora nessuna lezione per questo percorso",
  },
  {
    statusParam: "todo",
    lessonsLength: 0,
    expected: "Non hai ancora nessuna lezione per questo percorso",
  },
  {
    statusParam: "done",
    lessonsLength: 0,
    expected: "Non hai ancora nessuna lezione per questo percorso",
  },
  {
    statusParam: "todo",
    lessonsLength: 3,
    expected: "Hai fatto tutte le lezioni di questo percorso 🎉",
  },
  {
    statusParam: "done",
    lessonsLength: 3,
    expected: "Nessuna lezione fatta in questo percorso",
  },
];

describe("emptyMessageLabel", () => {
  it.each(cases)(
    "returns $expected when status param is $statusParam and lessonsLength is $lessonsLength",
    ({ statusParam, lessonsLength, expected }) => {
      expect(emptyMessageLabel(statusParam, lessonsLength)).toBe(expected);
    },
  );
});
