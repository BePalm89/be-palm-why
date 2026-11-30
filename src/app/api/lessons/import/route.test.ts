import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "./route";

const upsert = vi.fn();

vi.mock("@/lib/supabase/supabase-admin", () => ({
  supabaseAdmin: { from: () => ({ upsert }) },
}));

type Result = { data: unknown; error: unknown };

function mockUpsert(
  result: Result = {
    data: [{ slug: "lesson-1", title: "Le leve" }],
    error: null,
  },
) {
  upsert.mockReturnValue({ select: () => Promise.resolve(result) });
}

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
    mockUpsert();
  });

  afterEach(() => vi.unstubAllEnvs());

  it("returns 401 without the authorization header", async () => {
    const response = await POST(request({ authorization: null }));

    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({ error: "Non autorizzata" });
    expect(upsert).not.toHaveBeenCalled();
  });

  it("returns 500 when the secret is an empty string", async () => {
    vi.stubEnv("IMPORT_SECRET", "");

    const response = await POST(request());

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "Internal server error" });
    expect(upsert).not.toHaveBeenCalled();
  });

  it("returns 400 when the body is not a valid JSON", async () => {
    const response = await POST(request({ body: "hello" }));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "JSON non valido" });
    expect(upsert).not.toHaveBeenCalled();
  });

  it("returns 400 when the body has the wrong format", async () => {
    const response = await POST(
      request({ body: JSON.stringify({ lezioni: 1 }) }),
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: expect.any(String) });
    expect(upsert).not.toHaveBeenCalled();
  });

  it("returns 500 when the user id env is an empty string", async () => {
    vi.stubEnv("IMPORT_USER_ID", "");

    const response = await POST(request());

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "Internal server error" });
    expect(upsert).not.toHaveBeenCalled();
  });

  it("returns 500 when the upsert is not working ", async () => {
    mockUpsert({ data: null, error: { message: "boom" } });

    const response = await POST(request());

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "Internal server error" });
    expect(upsert).toHaveBeenCalled();
  });

  it("returns 200 when everything is correct", async () => {
    const response = await POST(request());

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      imported: 1,
      lessons: [{ slug: "lesson-1", title: "Le leve" }],
    });

    expect(upsert).toHaveBeenCalledWith(
      [expect.objectContaining({ user_id: "user-1", slug: "lesson-1" })],
      { onConflict: "user_id,slug" },
    );
  });
});
