import { MasterDataScreen } from "@/features/master-data/master-data-screen";
import { masterData } from "@/features/master-data/service";
export default async function CategoriesPage(){return <MasterDataScreen entity="categories" records={await masterData.categories()}/>}
