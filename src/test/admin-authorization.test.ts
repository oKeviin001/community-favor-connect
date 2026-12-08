import { describe, it, expect, vi } from "vitest";
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: {} }));
import { assertAdmin } from "@/lib/kevin.server";

function ctx(opts: { authId: string | null; role: string | null; email?: string }, userId = "u1") {
  const q = { select: () => q, eq: () => q, maybeSingle: async () => ({ data: opts.role ? { role: opts.role } : null, error: null }) };
  return {
    userId,
    supabase: {
      auth: { getUser: async () => ({ data: { user: opts.authId ? { id: opts.authId, email: opts.email } : null }, error: null }) },
      from: () => q,
    },
  } as never;
}

describe("Autorização de administrador", () => {
  it("libera quem tem papel admin", async () => {
    await expect(assertAdmin(ctx({ authId: "u1", role: "admin" }))).resolves.toBeUndefined();
  });
  it("bloqueia usuário comum", async () => {
    await expect(assertAdmin(ctx({ authId: "u1", role: null }))).rejects.toThrow("Área restrita");
  });
  it("não dá passe livre pelo e-mail master sem papel admin", async () => {
    await expect(assertAdmin(ctx({ authId: "u1", role: null, email: "kevindosgames1@gmail.com" }))).rejects.toThrow("Área restrita");
  });
  it("bloqueia sessão que não corresponde ao usuário", async () => {
    await expect(assertAdmin(ctx({ authId: "outro", role: "admin" }))).rejects.toThrow("Autenticação inválida");
  });
});
