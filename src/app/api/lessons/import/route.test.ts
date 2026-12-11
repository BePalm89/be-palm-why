import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "./route";
import { saveLessons } from "@/lib/notebook/save-lessons";

vi.mock("@/lib/notebook/save-lessons", () => ({
  saveLessons: vi.fn(),
}));

const SECRET = "test-secret";

const VALID_BODY = {
  esportato_il: "2026-11-30",
  schema: 1,
  lezioni: [
    {
      id: "lesson-1",
      data: "2026-11-30",
      materia: "fisica",
      materia_nome: "Fisica",
      tappa: 1,
      tipo: "lezione",
      titolo: "Le leve",
      testo: "Le leve sono macchine semplici.",
      domande: [],
      flashcard: [],
      curiosita: [],
    },
  ],
};

function request({
  authorization = `Bearer ${SECRET}`,
  body = JSON.stringify(VALID_BODY),
}: { authorization?: string | null; body?: string } = {}) {
  const headers = new Headers({ "Content-Type": "application/json" });
  if (authorization !== null) headers.set("Authorization", authorization);

  return new NextRequest("http://localhost/api/lessons/import", {
    method: "POST",
    headers,
    body,
  });
}

describe("POST /api/lessons/import", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv("IMPORT_SECRET", SECRET);
    vi.stubEnv("IMPORT_USER_ID", "user-1");
  });

  afterEach(() => vi.unstubAllEnvs());

  it("returns 401 without the authorization header", async () => {
    const response = await POST(request({ authorization: null }));

    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({ error: "Non autorizzata" });
    expect(saveLessons).not.toHaveBeenCalled();
  });

  it("returns 500 when the secret is an empty string", async () => {
    vi.stubEnv("IMPORT_SECRET", "");

    const response = await POST(request());

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "Internal server error" });
    expect(saveLessons).not.toHaveBeenCalled();
  });

  it("returns 400 when the body is not a valid JSON", async () => {
    const response = await POST(request({ body: "hello" }));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "JSON non valido" });
    expect(saveLessons).not.toHaveBeenCalled();
  });

  it("returns 400 when the body has the wrong format", async () => {
    const response = await POST(
      request({ body: JSON.stringify({ lezioni: 1 }) }),
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: expect.any(String) });
    expect(saveLessons).not.toHaveBeenCalled();
  });

  it("returns 500 when the user id env is an empty string", async () => {
    vi.stubEnv("IMPORT_USER_ID", "");

    const response = await POST(request());

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "Internal server error" });
    expect(saveLessons).not.toHaveBeenCalled();
  });

  it("returns 500 when saveLessons fails", async () => {
    vi.mocked(saveLessons).mockResolvedValue({ ok: false, error: "boom" });

    const response = await POST(request());

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "Internal server error" });
    expect(saveLessons).toHaveBeenCalledWith(VALID_BODY.lezioni, "user-1");
  });

  it("returns 200 when everything is correct", async () => {
    vi.mocked(saveLessons).mockResolvedValue({
      ok: true,
      lessons: [{ id: "uuid-1", slug: "lesson-1", title: "Le leve" }],
    });

    const response = await POST(request());

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      imported: 1,
      lessons: [{ id: "uuid-1", slug: "lesson-1", title: "Le leve" }],
    });

    expect(saveLessons).toHaveBeenCalledWith(VALID_BODY.lezioni, "user-1");
  });
});
