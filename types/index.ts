export type Currency = "USD" | "EUR" | "GBP" | "PKR";
export interface CompanySettings { companyName: string; etsyShopName: string; email: string; phone: string; defaultCurrency: Currency; businessCurrency: Currency; exchangeRate: number; theme: "light" | "dark" | "system"; automaticBackup: boolean; backupFolder: string; }
export interface ExcelRow { id: string; [key: string]: string | number | boolean | null; }

