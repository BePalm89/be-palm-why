import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "./route";
import { createClient } from "@/lib/supabase/server";

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

const LESSONS = [
  {
    id: "1",
    date: "2026-11-30",
    subject: "fisica",
    step: 1,
    title: "Leve",
    color: null,
  },
  {
    id: "2",
    date: "2026-12-01",
    subject: "scienze",
    step: 1,
    title: "L'atomo da Rutherford a Fermi",
    color: null,
  },
];

type Result = { data: unknown; error: unknown };

function mockSupabase({
  loggedIn = true,
  paths = { data: [{ subject: "fisica" }], error: null } as Result,
  lessons = { data: LESSONS, error: null } as Result,
} = {}) {
  const eq = vi.fn(() => Promise.resolve(lessons));
  const ilike = vi.fn(() => Promise.resolve(lessons));

  const lessonsQuery = Object.assign(Promise.resolve(lessons), { eq, ilike });

  const supabase = {
    auth: {
      getClaims: async () => ({
        data: loggedIn ? { claims: { sub: "user-1" } } : null,
      }),
    },
    from: (table: string) =>
      table === "paths"
        ? { select: () => Promise.resolve(paths) }
        : { select: () => ({ order: () => lessonsQuery }) },
  };

  vi.mocked(createClient).mockResolvedValue(supabase as never);
  return { eq, ilike };
}

const request = (query = "") =>
  new NextRequest(`http://localhost/api/lessons${query}`);

describe("GET /api/lessons", () => {
  beforeEach(() => vi.clearAllMocks());

  it("returns 401 when the user is not logged in", async () => {
    mockSupabase({ loggedIn: false });

    const response = await GET(request());

    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({ error: "Non autenticata" });
  });

  it("returns 200 and filters by subject when subject is fisica", async () => {
    const { eq } = mockSupabase();
    const response = await GET(request("?subject=fisica"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(LESSONS);
    expect(eq).toHaveBeenCalledWith("subject", "fisica");
  });

  it("returns 200 and all the list of lesson when the user is logged and there is no query param", async () => {
    const { eq } = mockSupabase();
    const response = await GET(request(""));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(LESSONS);
    expect(eq).not.toHaveBeenCalled();
  });

  it("returns 400 and error materia non valida when the query params is arte", async () => {
    const { eq } = mockSupabase();
    const response = await GET(request("?subject=arte"));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "Materia non valida" });
  });

  it("returns 500 when loading paths fails", async () => {
    mockSupabase({ paths: { data: null, error: { message: "boom" } } });

    const response = await GET(request());

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "Internal server error" });
  });

  it("returns 500 when loading lessons fails", async () => {
    mockSupabase({ lessons: { data: null, error: { message: "boom" } } });

    const response = await GET(request());

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "Internal server error" });
  });

  it("returns 400 and error 'Specifica solo un titolo when the title params is an array", async () => {
    const { ilike } = mockSupabase();
    const response = await GET(request("?title=roma&title=romani"));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: "Specifica solo un titolo",
    });
  });

  it("returns 200 and filters by title when title is atomo", async () => {
    const { ilike } = mockSupabase();
    const response = await GET(request("?title=atomo"));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(LESSONS);
    expect(ilike).toHaveBeenCalledWith("title", "%atomo%");
  });

  it("returns 200 and all the list of lesson when the user is logged and there is no title param", async () => {
    const { ilike } = mockSupabase();
    const response = await GET(request(""));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(LESSONS);
    expect(ilike).not.toHaveBeenCalled();
  });
});
