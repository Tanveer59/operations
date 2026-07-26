import { MasterDataScreen } from "@/features/master-data/master-data-screen";
import { masterData } from "@/features/master-data/service";
export default async function ResourcesPage(){return <MasterDataScreen entity="resources" records={await masterData.resources()}/>}
