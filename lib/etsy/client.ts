import "server-only";
import { etsyCredentialStorage, type EtsyCredentials } from "./token";
import { refreshAccessToken, EtsyOAuthError } from "./oauth";

const apiBase = "https://api.etsy.com/v3/application";
export class EtsyApiError extends Error { constructor(message: string, public readonly status?: number) { super(message); } }

async function usableCredentials(forceRefresh = false): Promise<EtsyCredentials> {
  const credentials = await etsyCredentialStorage.get();
  if (!credentials.accessToken) throw new EtsyOAuthError("Etsy is not connected. Start the OAuth connection flow.", "missing_access_token", 401);
  if (forceRefresh || credentials.tokenExpiresAt <= Date.now() + 60_000) return refreshAccessToken(credentials);
  return credentials;
}

/** Performs a server-only, authenticated Etsy API request and refreshes expired access tokens once. */
export async function etsyFetch<T>(path: string, init: RequestInit = {}, retried = false): Promise<T> {
  const credentials = await usableCredentials();
  let response: Response;
  try { response = await fetch(`${apiBase}${path}`, { ...init, headers: { "x-api-key": `${credentials.apiKey}:${credentials.sharedSecret}`, Authorization: `Bearer ${credentials.accessToken}`, Accept: "application/json", ...init.headers }, cache: "no-store" }); } catch { throw new EtsyApiError("Unable to reach Etsy. Check the network and try again."); }
  if (response.status === 401 && !retried) { await usableCredentials(true); return etsyFetch<T>(path, init, true); }
  if (response.status === 429 && !retried) { await new Promise(resolve => setTimeout(resolve, 1_000)); return etsyFetch<T>(path, init, true); }
  if (!response.ok) throw new EtsyApiError(`Etsy request failed with status ${response.status}.`, response.status);
  return response.json() as Promise<T>;
}

export interface EtsyShop { shop_id: number; shop_name: string; }
export async function getCurrentUserShops(accessToken: string, credentials: EtsyCredentials): Promise<EtsyShop[]> {
  let response: Response;
  try { response = await fetch(`${apiBase}/users/me/shops`, { headers: { "x-api-key": `${credentials.apiKey}:${credentials.sharedSecret}`, Authorization: `Bearer ${accessToken}`, Accept: "application/json" }, cache: "no-store" }); } catch { throw new EtsyApiError("Unable to reach Etsy while loading shop details."); }
  const data: unknown = await response.json().catch(() => ({})); if (!response.ok) throw new EtsyApiError("Etsy could not load shops for the authorized account.", response.status);
  if (!data || typeof data !== "object" || !("results" in data) || !Array.isArray(data.results)) throw new EtsyApiError("Etsy returned invalid shop details.");
  const shops = data.results.filter((shop): shop is EtsyShop => Boolean(shop) && typeof shop === "object" && "shop_id" in shop && "shop_name" in shop && typeof shop.shop_id === "number" && typeof shop.shop_name === "string");
  if (!shops.length) throw new EtsyApiError("No Etsy shop was found for this authorized account.", 404);
  return shops;
}
