export type ResourceType = "Pattern Master" | "Maker" | "Supplier" | "Courier" | "Designer" | "Quality Inspector" | "Packing Staff";
export type ResourceStatus = "Available" | "Busy" | "Unavailable" | "Inactive";
export interface BaseRecord { id:string; createdAt:string; updatedAt:string; }
export interface Category extends BaseRecord { name:string; description:string; active:boolean; }
export interface Material extends BaseRecord { sku:string; name:string; categoryId:string; unit:string; costPerUnit:number; currentStock:number; minimumStock:number; supplierId:string; notes:string; active:boolean; }
export interface Resource extends BaseRecord { name:string; type:ResourceType; phone:string; whatsapp:string; email:string; city:string; averageCompletionTime:number; status:ResourceStatus; notes:string; }
export interface ProductTemplate extends BaseRecord { productName:string; categoryId:string; estimatedProductionDays:number; description:string; }
export interface ProductTemplateItem extends BaseRecord { templateId:string; materialId:string; quantity:number; unit:string; required:boolean; notes:string; }
export type MasterEntity = "categories" | "materials" | "resources" | "templates";
