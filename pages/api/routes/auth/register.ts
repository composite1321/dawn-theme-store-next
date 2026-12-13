import type { NextApiRequest, NextApiResponse } from "next";
import jwt from 'jsonwebtoken'
import * as argon2 from 'argon2'
import { db } from '@/prisma/db'
import { cors } from "@/lib/cors";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if(cors(req,res)) return
  if (req.method !== "POST") {
    return res.status(405).json({ msg: "Method not allowed" });
  }
  if(req.method === "POST"){
    const userReq = req.body

    const User = await db.orm.public.User.first({
      email:userReq.email
    })

    if(!User){
      const hash = await argon2.hash(userReq.password_1, {
          type: argon2.argon2id,
          memoryCost: 65536, // 64 MB
          timeCost: 3,       // 3 iterations
          parallelism: 4,    // 4 lanes
          hashLength: 32,    // 32-byte hash
        });
        
        const UserToDB = userReq
        delete UserToDB.password_1
        delete UserToDB.password_2
        
        const NewUser = await db.orm.public.User.create({
          ...UserToDB,
          password:hash
        })

       const UserSub = {
        id:NewUser.id,
        email:NewUser.email
       }

       const secret = process.env.JWT_SECRET;

       const token = jwt.sign(UserSub, secret, {
          expiresIn: "1h"
       })

      res.setHeader("Set-Cookie",`dawn-jwt=${token}; HttpOnly; Path=/; Max-Age=86400; SameSite=Strict${process.env.NODE_ENV === "production" ? "; Secure" : ""}`);
      res.status(200).json({ user:NewUser,jwt:token })
    }else{
      res.status(200).json({msg:"User With That Email Arleady Exists"})
    }
  }
}