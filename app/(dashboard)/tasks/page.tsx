import { PageHeader } from "@/components/dashboard-layout";
import { TaskList } from "@/features/orders/task-list";
import { taskService } from "@/features/operations/services";
export default async function TasksPage(){const tasks=await taskService.list();return <><PageHeader title="Task Queue" description="Locked tasks open automatically only after all prerequisites are completed."/><TaskList tasks={tasks}/></>}
