import { describe, it, expect } from "vitest";
import { signKevinRequest, verifyKevinRequest, generateKevinSecret, generateKevinNonce, encryptKevinSecret, decryptKevinSecret } from "@/lib/kevin-system/crypto.server";

const secret = generateKevinSecret();
const now = Date.now();
const ts = String(Math.floor(now / 1000));
const nonce = generateKevinNonce();
const base = { secret, method: "POST", pathAndQuery: "/api/public/kevin/v2/events", timestamp: ts, nonce, body: { a: 1 } };

describe("Protocolo Kevin V2 — HMAC", () => {
  it("aceita assinatura válida", async () => {
    const signature = await signKevinRequest(base);
    expect(await verifyKevinRequest({ ...base, signature, nowMs: now })).toBe(true);
  });
  it("rejeita corpo, rota, método ou nonce adulterados", async () => {
    const signature = await signKevinRequest(base);
    for (const change of [{ body: { a: 2 } }, { pathAndQuery: "/x" }, { method: "GET" }, { nonce: generateKevinNonce() }]) {
      expect(await verifyKevinRequest({ ...base, ...change, signature, nowMs: now })).toBe(false);
    }
  });
  it("rejeita fora da janela de 300 s e aceita dentro dela", async () => {
    const signature = await signKevinRequest(base);
    expect(await verifyKevinRequest({ ...base, signature, nowMs: now + 301_000 })).toBe(false);
    expect(await verifyKevinRequest({ ...base, signature, nowMs: now + 299_000 })).toBe(true);
  });
  it("rejeita segredo errado", async () => {
    const signature = await signKevinRequest(base);
    expect(await verifyKevinRequest({ ...base, secret: generateKevinSecret(), signature, nowMs: now })).toBe(false);
  });
  it("cifra e decifra o segredo com a chave mestra", async () => {
    const master = generateKevinSecret();
    const enc = await encryptKevinSecret(secret, master);
    expect(enc).not.toContain(secret);
    expect(await decryptKevinSecret(enc, master)).toBe(secret);
    await expect(decryptKevinSecret(enc, generateKevinSecret())).rejects.toThrow();
  });
});
