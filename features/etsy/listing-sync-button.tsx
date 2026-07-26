"use client";
import { useActionState } from "react";
import { etsyInitial,syncEtsyListings } from "./actions";
export function ListingSyncButton(){const [state,action,pending]=useActionState(syncEtsyListings,etsyInitial);return <><form action={action}><button disabled={pending} className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white dark:bg-white dark:text-slate-900">{pending?"Syncing�":"Sync Etsy Listings"}</button></form>{state.message&&<p className={state.ok?"mt-2 text-sm text-emerald-600":"mt-2 text-sm text-red-600"}>{state.message}</p>}</>}
