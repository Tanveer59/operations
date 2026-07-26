import "server-only";
import { excelDb } from "@/lib/excel/service";
import type { Category, Material, ProductTemplate, ProductTemplateItem, Resource } from "@/types/master-data";
import type { ExcelRow } from "@/types";
const now=()=>new Date().toISOString(); const id=()=>crypto.randomUUID();
type Stored<T> = T & ExcelRow;
function fromRow<T>(row:Record<string,unknown>):T{return row as T;}
function bool(value:unknown){return value===true||value==="true";}
function number(value:unknown){return Number(value)||0;}
export const masterData={
 async categories():Promise<Category[]>{return (await excelDb.readSheet<Stored<Category>>("Categories")).map(row=>({...fromRow<Category>(row),active:bool(row.active)}));},
 async materials():Promise<Material[]>{return (await excelDb.readSheet<Stored<Material>>("Materials")).map(row=>({...fromRow<Material>(row),active:bool(row.active),costPerUnit:number(row.costPerUnit),currentStock:number(row.currentStock),minimumStock:number(row.minimumStock)}));},
 async resources():Promise<Resource[]>{return (await excelDb.readSheet<Stored<Resource>>("Resources")).map(row=>({...fromRow<Resource>(row),averageCompletionTime:number(row.averageCompletionTime)}));},
 async templates():Promise<ProductTemplate[]>{return (await excelDb.readSheet<Stored<ProductTemplate>>("ProductTemplates")).map(row=>({...fromRow<ProductTemplate>(row),estimatedProductionDays:number(row.estimatedProductionDays)}));},
 async templateItems(templateId?:string):Promise<ProductTemplateItem[]>{const rows=await excelDb.readSheet<Stored<ProductTemplateItem>>("ProductTemplateItems");return rows.filter(row=>!templateId||row.templateId===templateId).map(row=>({...fromRow<ProductTemplateItem>(row),quantity:number(row.quantity),required:bool(row.required)}));},
 async createCategory(input:Omit<Category,"id"|"createdAt"|"updatedAt">){const record={...input,id:id(),createdAt:now(),updatedAt:now()};return excelDb.insertRow("Categories",record);},
 async updateCategory(recordId:string,input:Omit<Category,"id"|"createdAt"|"updatedAt">){return excelDb.updateRow("Categories",recordId,{...input,updatedAt:now()});},
 async createMaterial(input:Omit<Material,"id"|"createdAt"|"updatedAt">){const record={...input,id:id(),createdAt:now(),updatedAt:now()};return excelDb.insertRow("Materials",record);},
 async updateMaterial(recordId:string,input:Omit<Material,"id"|"createdAt"|"updatedAt">){return excelDb.updateRow("Materials",recordId,{...input,updatedAt:now()});},
 async createResource(input:Omit<Resource,"id"|"createdAt"|"updatedAt">){const record={...input,id:id(),createdAt:now(),updatedAt:now()};return excelDb.insertRow("Resources",record);},
 async updateResource(recordId:string,input:Omit<Resource,"id"|"createdAt"|"updatedAt">){return excelDb.updateRow("Resources",recordId,{...input,updatedAt:now()});},
 async saveTemplate(recordId:string|undefined,input:Omit<ProductTemplate,"id"|"createdAt"|"updatedAt">,items:Omit<ProductTemplateItem,"id"|"templateId"|"createdAt"|"updatedAt">[]){const stamp=now();const template=recordId?await excelDb.updateRow("ProductTemplates",recordId,{...input,updatedAt:stamp}):await excelDb.insertRow("ProductTemplates",{...input,id:id(),createdAt:stamp,updatedAt:stamp});if(!template) throw new Error("Template not found");const all=await this.templateItems();const retained=all.filter(item=>item.templateId!==template.id);const replacements=items.map(item=>({...item,id:id(),templateId:template.id,createdAt:stamp,updatedAt:stamp}));await excelDb.writeSheet("ProductTemplateItems",[...retained,...replacements] as Stored<ProductTemplateItem>[]);return template;},
 async delete(entity:"Categories"|"Materials"|"Resources"|"ProductTemplates",recordId:string){if(entity==="ProductTemplates"){const items=await this.templateItems();await excelDb.writeSheet("ProductTemplateItems",items.filter(item=>item.templateId!==recordId) as Stored<ProductTemplateItem>[]);}return excelDb.deleteRow(entity,recordId);},
 async counts(){const [resources,materials,templates]=await Promise.all([this.resources(),this.materials(),this.templates()]);return {resources:resources.length,materials:materials.length,lowStock:materials.filter(item=>item.currentStock<=item.minimumStock).length,templates:templates.length};}
};

