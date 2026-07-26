import "server-only";
import { copyFile, mkdir } from "fs/promises";
import path from "path";
import type { ExcelRow } from "@/types";
import { loadWorkbook, saveWorkbook, workbookPath, sheetNames } from "./workbook";
export type SheetName = (typeof sheetNames)[number];
export const excelDb = {
  async readSheet<T extends ExcelRow>(name: SheetName): Promise<T[]> { const sheet=(await loadWorkbook()).getWorksheet(name); if(!sheet) return []; const headers=(sheet.getRow(1).values as unknown[]).slice(1).map(String); return sheet.getRows(2,Math.max(0,sheet.rowCount-1))?.map(row=>Object.fromEntries(headers.map((header,i)=>[header,row.getCell(i+1).value ?? ""])) as T) ?? []; },
  async writeSheet<T extends ExcelRow>(name: SheetName, rows:T[]) { const book=await loadWorkbook(); const sheet=book.getWorksheet(name); if(!sheet) throw new Error("Unknown worksheet"); sheet.spliceRows(1,sheet.rowCount); const headers=Array.from(new Set(rows.flatMap(row=>Object.keys(row)))); sheet.addRow(headers); rows.forEach(row=>sheet.addRow(headers.map(h=>row[h] ?? ""))); await saveWorkbook(book); },
  async insertRow<T extends ExcelRow>(name:SheetName,row:T) { const rows=await this.readSheet<T>(name); rows.push(row); await this.writeSheet(name,rows); return row; },
  async updateRow<T extends ExcelRow>(name:SheetName,id:string,changes:Partial<T>) { const rows=await this.readSheet<T>(name); const index=rows.findIndex(row=>row.id===id); if(index<0) return null; rows[index]={...rows[index],...changes}; await this.writeSheet(name,rows); return rows[index]; },
  async deleteRow(name:SheetName,id:string) { const rows=await this.readSheet(name); const filtered=rows.filter(row=>row.id!==id); if(filtered.length===rows.length) return false; await this.writeSheet(name,filtered); return true; },
  async findRow<T extends ExcelRow>(name:SheetName,predicate:(row:T)=>boolean) { return (await this.readSheet<T>(name)).find(predicate) ?? null; },
  async backupWorkbook(folder:string) { await mkdir(folder,{recursive:true}); await loadWorkbook(); const target=path.join(folder,`production-${new Date().toISOString().replaceAll(":","-")}.xlsx`); await copyFile(workbookPath,target); return target; }
};

