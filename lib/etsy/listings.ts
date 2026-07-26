import "server-only";
import { etsyFetch } from "./client";
import { etsyCredentialStorage } from "./token";
import type { EtsyListing,EtsyPagedResponse } from "./types";
export async function listListings(){const credentials=await etsyCredentialStorage.get();if(!credentials.shopId)throw new Error("Etsy shop ID is unavailable. Complete Etsy OAuth connection first.");return etsyFetch<EtsyPagedResponse<EtsyListing>>(`/shops/${credentials.shopId}/listings/active?limit=100&includes=Images`);}
