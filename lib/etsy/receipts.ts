import "server-only";
import { etsyFetch } from "./client";
import { etsyCredentialStorage } from "./token";
import type { EtsyPagedResponse,EtsyReceipt } from "./types";
export async function listReceipts(){const credentials=await etsyCredentialStorage.get();if(!credentials.shopId)throw new Error("Etsy shop ID is unavailable. Complete Etsy OAuth connection first.");return etsyFetch<EtsyPagedResponse<EtsyReceipt>>(`/shops/${credentials.shopId}/receipts?limit=100&was_paid=true`);}
