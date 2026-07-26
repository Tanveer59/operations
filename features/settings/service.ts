import "server-only";
import type { CompanySettings, ExcelRow } from "@/types";
import { excelDb } from "@/lib/excel/service";
const defaults: CompanySettings={companyName:"EPMS",etsyShopName:"My Etsy Shop",email:"admin@example.com",phone:"+1 555 0100",defaultCurrency:"USD",businessCurrency:"USD",exchangeRate:1,theme:"system",automaticBackup:true,backupFolder:"backups"};
interface SettingsRow extends ExcelRow { key:string; value:string }
export async function getSettings():Promise<CompanySettings> { const rows=await excelDb.readSheet<SettingsRow>("Settings"); if(!rows.length) return defaults; const data=Object.fromEntries(rows.map(row=>[row.key,row.key==="automaticBackup"?row.value==="true":row.key==="exchangeRate"?Number(row.value):row.value])); return {...defaults,...data} as CompanySettings; }
export async function saveSettings(settings:CompanySettings) { const rows=Object.entries(settings).map(([key,value])=>({id:key,key,value:String(value)})); await excelDb.writeSheet("Settings",rows); return settings; }

