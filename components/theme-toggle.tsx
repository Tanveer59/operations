"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
export function ThemeToggle(){const [dark,setDark]=useState(false);useEffect(()=>setDark(document.documentElement.classList.contains("dark")),[]);function toggle(){const next=!dark;setDark(next);document.documentElement.classList.toggle("dark",next)}return <button onClick={toggle} aria-label="Toggle theme" className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-zinc-800">{dark?<Sun size={17}/>:<Moon size={17}/>}</button>}
