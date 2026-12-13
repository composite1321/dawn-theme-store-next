
import { cors } from "@/lib/cors";
import type { NextApiRequest, NextApiResponse } from "next";
import { cookies } from 'next/headers';

export async function handler(req:NextApiRequest,res:NextApiResponse) { 
 
 
 if(cors(req,res)) return
    
 if(req.method === "GET"){
     const cookieStore = await cookies()
     cookieStore.delete('dawn-jwt')
     return res.status(200).json({ jwt: null })
 }else{
    return res.status(405).json({ msg: "Method not allowed" });
 }
}