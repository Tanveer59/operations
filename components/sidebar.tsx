import Link from "next/link";
export function Sidebar({items}:{items:{label:string;href:string}[]}){return <nav aria-label="Primary navigation" className="space-y-1">{items.map(item=><Link key={item.href} href={item.href} className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-zinc-800">{item.label}</Link>)}</nav>}
