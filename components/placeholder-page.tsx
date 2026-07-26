import { PageHeader } from "@/components/dashboard-layout";
export function PlaceholderPage({title}:{title:string}){return <><PageHeader title={title} description={`${title} is ready for its future module.`}/><div className="rounded-xl border border-dashed bg-white p-10 text-center text-sm text-slate-500 dark:border-zinc-800 dark:bg-zinc-900">No {title.toLowerCase()} data is available yet.</div></>}

