import "server-only";
import type { EtsyReceipt } from "./types";
export function customerFromReceipt(receipt:EtsyReceipt){return {name:receipt.name??"Etsy Customer",email:receipt.buyer_email??"",address:[receipt.first_line,receipt.city,receipt.zip,receipt.country_iso].filter(Boolean).join(", ")};}
