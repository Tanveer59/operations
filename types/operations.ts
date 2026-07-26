export type OrderStatus="New"|"Waiting for Pattern"|"Waiting for Materials"|"In Production"|"Quality Check"|"Packing"|"Shipping"|"Completed"|"Cancelled";
export type OrderPriority="Critical"|"High"|"Medium"|"Low";
export type TaskStatus="Pending"|"Locked"|"In Progress"|"Completed"|"Cancelled";
export interface Order {id:string;orderNumber:string;customerName:string;customerPhone:string;customerEmail:string;shippingAddress:string;measurements:string;templateId:string;size:string;color:string;material:string;deadline:string;priority:OrderPriority;specialInstructions:string;customerImages:string;referenceImages:string;status:OrderStatus;notes:string;createdAt:string;updatedAt:string;}
export interface OrderItem {id:string;orderId:string;materialId:string;materialName:string;quantity:number;unit:string;required:boolean;estimatedUnitCost:number;createdAt:string;}
export interface Task {id:string;orderId:string;title:string;reason:string;assignedTo:string;priority:OrderPriority;status:TaskStatus;dueDate:string;dependsOn:string;resourceType:string;createdAt:string;updatedAt:string;}
export interface TimelineEvent {id:string;orderId:string;event:string;responsibleResource:string;notes:string;createdAt:string;}
export interface Activity {id:string;orderId:string;message:string;createdAt:string;}
export interface AssistantAlert {id:string;severity:OrderPriority;message:string;orderId?:string;href:string;}
