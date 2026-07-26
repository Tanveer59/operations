import { NextResponse } from "next/server";
import { createPkcePair } from "@/lib/etsy/pkce";
import { createOAuthState, encryptOAuthCookie, etsyOAuthCookie } from "@/lib/etsy/state";
import { etsyCredentialStorage } from "@/lib/etsy/token";

export const runtime = "nodejs";
const scopes = ["shops_r", "shops_w", "listings_r", "listings_w", "transactions_r", "transactions_w", "billing_r", "profile_r", "email_r"];

export async function GET() {
  try {
    const credentials = await etsyCredentialStorage.get();
    const redirectUri = new URL(credentials.redirectUri);
    if (redirectUri.protocol !== "https:") return NextResponse.json({ error: "invalid_redirect_uri", message: "ETSY_REDIRECT_URI must be an exact HTTPS callback URL registered in Etsy Developer Apps." }, { status: 500 });
    const { codeVerifier, codeChallenge } = createPkcePair(); const state = createOAuthState();
    const authorizationUrl = new URL("https://www.etsy.com/oauth/connect");
    authorizationUrl.search = new URLSearchParams({ response_type: "code", client_id: credentials.apiKey, redirect_uri: credentials.redirectUri, scope: scopes.join(" "), state, code_challenge: codeChallenge, code_challenge_method: "S256" }).toString();
    const response = NextResponse.redirect(authorizationUrl); response.cookies.set(etsyOAuthCookie.name, encryptOAuthCookie(state, codeVerifier), etsyOAuthCookie); return response;
  } catch (error) { return NextResponse.json({ error: "oauth_configuration_error", message: error instanceof Error ? error.message : "Etsy OAuth configuration failed." }, { status: 500 }); }
}
