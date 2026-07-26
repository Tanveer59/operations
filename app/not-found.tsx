import Link from "next/link";
export default function NotFound(){return <main className="grid min-h-screen place-items-center text-center"><div><h1 className="text-4xl font-bold">404</h1><p className="mt-2 text-slate-500">This page does not exist.</p><Link href="/dashboard" className="mt-5 inline-block text-sm underline">Back to dashboard</Link></div></main>}

