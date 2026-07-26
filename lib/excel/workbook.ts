import "server-only";
import ExcelJS from "exceljs";
import { mkdir } from "fs/promises";
import path from "path";
const directory = path.join(process.cwd(), "database");
export const workbookPath = path.join(directory, "production.xlsx");
export const sheetNames = ["Users","Settings","Orders","Products","Resources","Inventory","Expenses","Tasks","Logs","Categories","OrderItems","TaskHistory","Timeline","CustomerMessages","ActivityLog","Materials","ProductTemplates","ProductTemplateItems","EtsyOrders","EtsyListings","Customers","SyncHistory"] as const;
export async function loadWorkbook() { await mkdir(directory,{recursive:true}); const book = new ExcelJS.Workbook(); try { await book.xlsx.readFile(workbookPath); } catch { for (const name of sheetNames) { const sheet=book.addWorksheet(name); sheet.addRow(["id"]); } await book.xlsx.writeFile(workbookPath); } for (const name of sheetNames) if (!book.getWorksheet(name)) book.addWorksheet(name).addRow(["id"]); return book; }
export async function saveWorkbook(book: ExcelJS.Workbook) { await book.xlsx.writeFile(workbookPath); }




