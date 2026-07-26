import { MasterDataScreen } from "@/features/master-data/master-data-screen";
import { masterData } from "@/features/master-data/service";
export default async function MaterialsPage(){const [records,categories,resources]=await Promise.all([masterData.materials(),masterData.categories(),masterData.resources()]);return <MasterDataScreen entity="materials" records={records} categories={categories} resources={resources.filter(resource=>resource.type==="Supplier")}/>}
