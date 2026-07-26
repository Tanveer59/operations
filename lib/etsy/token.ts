import "server-only";
import { mkdir, readFile, rename, writeFile } from "fs/promises";
import path from "path";

export interface EtsyCredentials { apiKey: string; sharedSecret: string; redirectUri: string; accessToken: string; refreshToken: string; shopId: string; tokenExpiresAt: number; }
export interface EtsyCredentialStorage { get(): Promise<EtsyCredentials>; save(tokens: Pick<EtsyCredentials, "accessToken" | "refreshToken" | "shopId" | "tokenExpiresAt">): Promise<void>; }

const envPath = path.join(process.cwd(), ".env.local");
function parseEnv(source: string): Record<string, string> { return Object.fromEntries(source.split(/\r?\n/).flatMap(line => { const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/); if (!match || match[1].startsWith("#")) return []; const value = match[2].replace(/^(["'])(.*)\1$/, "$2"); return [[match[1], value]]; })); }
async function localValues(): Promise<Record<string, string>> { try { return parseEnv(await readFile(envPath, "utf8")); } catch { return {}; } }
function required(values: Record<string, string>, key: string): string { const value = values[key]; if (!value) throw new Error(`Missing required environment variable: ${key}`); return value; }

/** Local credential store; replace this implementation with a database-backed store without changing OAuth/client code. */
export class EnvFileEtsyCredentialStorage implements EtsyCredentialStorage {
  async get(): Promise<EtsyCredentials> {
    const file = await localValues();
    const values = { ...process.env, ...file } as Record<string, string>;
    const apiKey = values.ETSY_API_KEY || values.ETSY_APP_KEY || "";
    const sharedSecret = values.ETSY_SHARED_SECRET || "";
    const redirectUri = values.ETSY_REDIRECT_URI || "";
    if (!apiKey || !sharedSecret || !redirectUri) throw new Error("ETSY_API_KEY, ETSY_SHARED_SECRET, and ETSY_REDIRECT_URI must be configured.");
    return { apiKey, sharedSecret, redirectUri, accessToken: values.ETSY_ACCESS_TOKEN || "", refreshToken: values.ETSY_REFRESH_TOKEN || "", shopId: values.ETSY_SHOP_ID || "", tokenExpiresAt: Number(values.ETSY_TOKEN_EXPIRES_AT) || 0 };
  }

  async save(tokens: Pick<EtsyCredentials, "accessToken" | "refreshToken" | "shopId" | "tokenExpiresAt">): Promise<void> {
    await mkdir(path.dirname(envPath), { recursive: true });
    let source = ""; try { source = await readFile(envPath, "utf8"); } catch { source = ""; }
    const replacement: Record<string, string> = { ETSY_ACCESS_TOKEN: tokens.accessToken, ETSY_REFRESH_TOKEN: tokens.refreshToken, ETSY_SHOP_ID: tokens.shopId, ETSY_TOKEN_EXPIRES_AT: String(tokens.tokenExpiresAt) };
    for (const [key, value] of Object.entries(replacement)) { const expression = new RegExp(`^\\s*${key}=.*$`, "m"); source = expression.test(source) ? source.replace(expression, `${key}=${value}`) : `${source.trimEnd()}\n${key}=${value}\n`; }
    const temporary = `${envPath}.${process.pid}.tmp`; await writeFile(temporary, source, { encoding: "utf8", mode: 0o600 }); await rename(temporary, envPath);
  }
}

export const etsyCredentialStorage = new EnvFileEtsyCredentialStorage();
