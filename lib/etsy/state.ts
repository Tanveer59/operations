import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes, timingSafeEqual } from "crypto";

const algorithm = "aes-256-gcm";
const cookieName = "epms_etsy_oauth";

function encryptionKey(): Buffer {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET is required to secure Etsy OAuth cookies.");
  return createHash("sha256").update(secret).digest();
}

export function createOAuthState(): string { return randomBytes(32).toString("base64url"); }

/** Encrypts the short-lived OAuth state and verifier before placing them in an HttpOnly cookie. */
export function encryptOAuthCookie(state: string, codeVerifier: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv(algorithm, encryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(JSON.stringify({ state, codeVerifier }), "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString("base64url");
}

export function decryptOAuthCookie(value: string): { state: string; codeVerifier: string } {
  const payload = Buffer.from(value, "base64url");
  if (payload.length < 29) throw new Error("Missing or invalid Etsy OAuth cookie.");
  const [iv, tag, encrypted] = [payload.subarray(0, 12), payload.subarray(12, 28), payload.subarray(28)];
  const decipher = createDecipheriv(algorithm, encryptionKey(), iv);
  decipher.setAuthTag(tag);
  const parsed: unknown = JSON.parse(Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8"));
  if (!parsed || typeof parsed !== "object" || !("state" in parsed) || !("codeVerifier" in parsed) || typeof parsed.state !== "string" || typeof parsed.codeVerifier !== "string") throw new Error("Invalid Etsy OAuth cookie.");
  return { state: parsed.state, codeVerifier: parsed.codeVerifier };
}

export function statesMatch(expected: string, received: string): boolean {
  const left = Buffer.from(expected); const right = Buffer.from(received);
  return left.length === right.length && timingSafeEqual(left, right);
}

export const etsyOAuthCookie = { name: cookieName, maxAge: 600, httpOnly: true, sameSite: "lax" as const, secure: process.env.NODE_ENV === "production", path: "/" };
