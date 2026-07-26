import { z } from "zod";
export const settingsSchema = z.object({ companyName: z.string().min(1), etsyShopName: z.string().min(1), email: z.email(), phone: z.string().min(3), defaultCurrency: z.enum(["USD","EUR","GBP","PKR"]), businessCurrency: z.enum(["USD","EUR","GBP","PKR"]), exchangeRate: z.coerce.number().positive(), theme: z.enum(["light","dark","system"]), automaticBackup: z.boolean(), backupFolder: z.string().min(1) });
export type SettingsInput = z.infer<typeof settingsSchema>;

