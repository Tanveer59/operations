import "server-only";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
export async function saveUpload(file: File) { const folder=path.join(process.cwd(),"public","uploads"); await mkdir(folder,{recursive:true}); const name=`${crypto.randomUUID()}${path.extname(file.name)}`; await writeFile(path.join(folder,name),Buffer.from(await file.arrayBuffer())); return `/uploads/${name}`; }

