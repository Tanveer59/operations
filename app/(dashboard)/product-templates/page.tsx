import { MasterDataScreen } from "@/features/master-data/master-data-screen";
import { masterData } from "@/features/master-data/service";
export default async function TemplatesPage(){const [records,categories,materials,templateItems]=await Promise.all([masterData.templates(),masterData.categories(),masterData.materials(),masterData.templateItems()]);return <MasterDataScreen entity="templates" records={records} categories={categories} materials={materials} templateItems={templateItems}/>}
