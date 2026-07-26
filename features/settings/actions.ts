"use server";
import { revalidatePath } from "next/cache";
import { settingsSchema } from "@/lib/validations/settings";
import { saveSettings } from "@/features/settings/service";
export async function updateSettings(_: {success:boolean;message:string}, formData:FormData){const parsed=settingsSchema.safeParse({companyName:formData.get("companyName"),etsyShopName:formData.get("etsyShopName"),email:formData.get("email"),phone:formData.get("phone"),defaultCurrency:formData.get("defaultCurrency"),businessCurrency:formData.get("businessCurrency"),exchangeRate:formData.get("exchangeRate"),theme:formData.get("theme"),automaticBackup:formData.get("automaticBackup")==="on",backupFolder:formData.get("backupFolder")});if(!parsed.success)return {success:false,message:"Please provide valid settings."};await saveSettings(parsed.data);revalidatePath("/settings");return {success:true,message:"Settings saved."};}

