import { describe, it, expect, vi, beforeEach } from "vitest";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { setLessonDone } from "./actions";

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

const VALID_ID = "3f1c2b6e-8a4d-4c2b-9e1f-2a7b5c9d0e11";

function mockSupabase({ error = null as unknown } = {}) {
  const eq = vi.fn(() => Promise.resolve({ error }));
  const update = vi.fn(() => ({ eq }));
  const supabase = { from: vi.fn(() => ({ update })) };

  vi.mocked(createClient).mockResolvedValue(supabase as never);
  return { update, eq };
}

describe("setLessonDone", () => {
  beforeEach(() => vi.clearAllMocks());

  it("should return an error if lessonId is invalid", async () => {
    const result = await setLessonDone("invalid-id", true);

    expect(result).toEqual({
      error: "L'ID della lezione non è valido",
    });

    expect(createClient).not.toHaveBeenCalled();
  });

  it("should return an error if done is invalid", async () => {
    const result = await setLessonDone(VALID_ID, "true" as never);

    expect(result).toEqual({
      error: "Il valore di done non è un booleano",
    });

    expect(createClient).not.toHaveBeenCalled();
  });

  it("should return an error if Supabase update fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    const { update, eq } = mockSupabase({
      error: { message: "Database error" },
    });

    const result = await setLessonDone(VALID_ID, true);

    expect(update).toHaveBeenCalledWith({ is_done: true });
    expect(eq).toHaveBeenCalledWith("id", VALID_ID);

    expect(result).toEqual({
      error: "Non sono riuscita a salvare. Riprova.",
    });

    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it.each([true, false])(
    "should set is_done to %s and revalidate the path",
    async (done) => {
      const { update, eq } = mockSupabase();

      const result = await setLessonDone(VALID_ID, done);

      expect(update).toHaveBeenCalledWith({ is_done: done });
      expect(eq).toHaveBeenCalledWith("id", VALID_ID);

      expect(revalidatePath).toHaveBeenCalledWith(`/lessons/${VALID_ID}`);
      expect(revalidatePath).toHaveBeenCalledWith("/");
      expect(revalidatePath).toHaveBeenCalledWith("/paths");

      expect(result).toBeUndefined();
    },
  );
});
