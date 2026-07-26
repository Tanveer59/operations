import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
const schema=z.object({email:z.email(),password:z.string().min(8)});
const email=process.env.ADMIN_EMAIL ?? "admin@epms.local";
const passwordHash=process.env.ADMIN_PASSWORD_HASH ?? bcrypt.hashSync(process.env.ADMIN_PASSWORD ?? "ChangeMe123!",10);
export const { handlers, auth, signIn, signOut }=NextAuth({ providers:[Credentials({credentials:{email:{},password:{}},async authorize(credentials){const value=schema.safeParse(credentials); if(!value.success || value.data.email!==email || !await bcrypt.compare(value.data.password,passwordHash)) return null; return {id:"admin",email,name:"Administrator",role:"admin"};}})], callbacks:{jwt({token,user}){if(user) token.role="admin";return token;},session({session,token}){if(session.user && token.role==="admin") session.user.role="admin";return session;},authorized({auth,request}){const secure=["/dashboard","/settings","/orders","/products","/production","/inventory","/resources","/materials","/categories","/product-templates","/finance","/reports","/tasks","/search","/listings","/customers"].some(path=>request.nextUrl.pathname.startsWith(path)); return secure ? auth?.user?.role==="admin" : true;}}, pages:{signIn:"/login"},secret:process.env.AUTH_SECRET ?? "development-secret-replace-before-production",session:{strategy:"jwt"},trustHost:true });






