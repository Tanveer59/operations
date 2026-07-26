"use server";
import { revalidatePath } from "next/cache";
import { etsyService } from "@/services/etsy.service";
export type EtsyActionState={ok:boolean;message:string};export const etsyInitial:EtsyActionState={ok:false,message:""};
export async function syncEtsyOrders(_:EtsyActionState):Promise<EtsyActionState>{const result=await etsyService.syncOrders();revalidatePath("/dashboard");revalidatePath("/orders");revalidatePath("/settings");revalidatePath("/customers");return {ok:result.errors.length===0,message:result.errors.length?`Imported ${result.imported}; ${result.errors[0]}`:`Imported ${result.imported}, updated ${result.updated} Etsy orders.`};}
export async function syncEtsyListings(_:EtsyActionState):Promise<EtsyActionState>{try{const count=await etsyService.syncListings();revalidatePath("/listings");return {ok:true,message:`Synced ${count} listings.`};}catch(error){return {ok:false,message:error instanceof Error?error.message:"Listing sync failed."};}}
export async function disconnectEtsy(_:EtsyActionState):Promise<EtsyActionState>{const result=etsyService.disconnect();revalidatePath("/settings");return {ok:true,message:result.message};}
