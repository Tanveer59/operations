import "server-only";
import { z } from "zod";
import { etsyCredentialStorage, type EtsyCredentials } from "./token";

const tokenResponseSchema = z.object({ access_token: z.string().min(1), refresh_token: z.string().min(1), expires_in: z.number().positive(), token_type: z.literal("Bearer") });
const tokenEndpoint = "https://api.etsy.com/v3/public/oauth/token";
export class EtsyOAuthError extends Error { constructor(message: string, public readonly code: string, public readonly status = 400) { super(message); } }

async function tokenRequest(body: URLSearchParams) {
  let response: Response;
  try { response = await fetch(tokenEndpoint, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" }, body, cache: "no-store" }); } catch { throw new EtsyOAuthError("Unable to reach Etsy. Check the network and try again.", "network_error", 502); }
  const data: unknown = await response.json().catch(() => ({}));
  if (!response.ok) { const message = typeof data === "object" && data && "error_description" in data && typeof data.error_description === "string" ? data.error_description : "Etsy rejected the authorization request."; const code = typeof data === "object" && data && "error" in data && typeof data.error === "string" ? data.error : "token_exchange_failed"; throw new EtsyOAuthError(message, code, response.status); }
  const parsed = tokenResponseSchema.safeParse(data); if (!parsed.success) throw new EtsyOAuthError("Etsy returned an invalid token response.", "invalid_token_response", 502); return parsed.data;
}

/** Exchanges a one-time authorization code, then persists the received tokens via the credential storage interface. */
export async function exchangeAuthorizationCode(code: string, codeVerifier: string) {
  const credentials = await etsyCredentialStorage.get();
  const token = await tokenRequest(new URLSearchParams({ grant_type: "authorization_code", client_id: credentials.apiKey, redirect_uri: credentials.redirectUri, code, code_verifier: codeVerifier }));
  return { accessToken: token.access_token, refreshToken: token.refresh_token, expiresAt: Date.now() + token.expires_in * 1000, credentials };
}

export async function refreshAccessToken(current?: EtsyCredentials): Promise<EtsyCredentials> {
  const credentials = current ?? await etsyCredentialStorage.get();
  if (!credentials.refreshToken) throw new EtsyOAuthError("Etsy authorization is missing. Connect Etsy first.", "missing_refresh_token", 401);
  const token = await tokenRequest(new URLSearchParams({ grant_type: "refresh_token", client_id: credentials.apiKey, refresh_token: credentials.refreshToken }));
  const refreshed = { accessToken: token.access_token, refreshToken: token.refresh_token, shopId: credentials.shopId, tokenExpiresAt: Date.now() + token.expires_in * 1000 };
  await etsyCredentialStorage.save(refreshed);
  return { ...credentials, ...refreshed };
}
