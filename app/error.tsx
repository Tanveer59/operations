"use client";
export default function Error({reset}:{error:Error;reset:()=>void}){return <main className="grid min-h-screen place-items-center p-6 text-center"><div><h1 className="text-2xl font-semibold">Something went wrong</h1><button onClick={reset} className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-white">Try again</button></div></main>}

