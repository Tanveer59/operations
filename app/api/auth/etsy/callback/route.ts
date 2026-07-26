import { NextRequest, NextResponse } from "next/server";
import { getCurrentUserShops } from "@/lib/etsy/client";
import { exchangeAuthorizationCode, EtsyOAuthError } from "@/lib/etsy/oauth";
import { decryptOAuthCookie, etsyOAuthCookie, statesMatch } from "@/lib/etsy/state";
import { etsyCredentialStorage } from "@/lib/etsy/token";

export const runtime = "nodejs";
function errorResponse(error: string, message: string, status: number) { return NextResponse.json({ error, message }, { status }); }
export async function GET(request: NextRequest) {
  const error = request.nextUrl.searchParams.get("error"); const description = request.nextUrl.searchParams.get("error_description");
  if (error) return errorResponse(error, description ?? "Etsy authorization was cancelled or rejected.", 400);
  const code = request.nextUrl.searchParams.get("code"); const state = request.nextUrl.searchParams.get("state"); const cookie = request.cookies.get(etsyOAuthCookie.name)?.value;
  if (!code) return errorResponse("missing_code", "Etsy did not return an authorization code.", 400);
  if (!state || !cookie) return errorResponse("invalid_state", "The OAuth session is missing or expired. Start the Etsy connection again.", 400);
  try {
    const saved = decryptOAuthCookie(cookie);
    if (!statesMatch(saved.state, state)) return errorResponse("invalid_state", "OAuth state validation failed. Start the Etsy connection again.", 400);
    const exchange = await exchangeAuthorizationCode(code, saved.codeVerifier); const shops = await getCurrentUserShops(exchange.accessToken, exchange.credentials); const shop = shops[0];
    await etsyCredentialStorage.save({ accessToken: exchange.accessToken, refreshToken: exchange.refreshToken, shopId: String(shop.shop_id), tokenExpiresAt: exchange.expiresAt });
    const response = NextResponse.redirect(new URL("/settings?etsy=connected", request.url)); response.cookies.set(etsyOAuthCookie.name, "", { ...etsyOAuthCookie, maxAge: 0 }); return response;
  } catch (failure) { const response = failure instanceof EtsyOAuthError ? errorResponse(failure.code, failure.message, failure.status) : errorResponse("oauth_callback_failed", failure instanceof Error ? failure.message : "Etsy authorization failed.", 500); response.cookies.set(etsyOAuthCookie.name, "", { ...etsyOAuthCookie, maxAge: 0 }); return response; }
}
