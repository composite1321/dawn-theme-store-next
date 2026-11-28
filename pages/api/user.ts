import type { NextApiRequest, NextApiResponse } from "next";
import jwt from 'jsonwebtoken'
import { db } from '@/prisma/db'
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "POST") {
    return res.status(405).json({ msg: "Method not allowed" });
  }
  if(req.method === "GET"){
    
    const header = req.headers.authorization
    const token = header?.startsWith("Bearer ") ? header.split(" ")[1] : null


    const sub = jwt.verify(
      token,
      process.env.JWT_SECRET!
    );

    switch(req.query.type){
      case 'user':
        const User = await db.orm.public.User.first({email:sub.email})
        if(User){
          res.status(200).json({
            user:User  
          });
        }else{
          res.status(401).json({msg:"Content Not Found"})
        }
        break
      case 'all':
        const Users = await db.orm.public.User.all()
         if(Users){
          res.status(200).json({
            users:Users
          });
        }else{
          res.status(401).json({msg:"Content Not Found"})
        }
    }
    res.status(500).json({msg:"Error Internal"})
  }
}