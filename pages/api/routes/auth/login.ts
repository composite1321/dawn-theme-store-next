import type { NextApiRequest, NextApiResponse } from "next";
import jwt from 'jsonwebtoken'
import * as argon2 from 'argon2'
import { db } from "@/prisma/db";
import { cors } from "@/lib/cors";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {

  if(cors(req,res)) return

  if(req.method === "POST"){
    const userReq = req.body

    const User = await db.orm.public.User.first({ email:userReq.email })

    if(User){
      const isVerifed = await argon2.verify(User.password,userReq.password)
      if(isVerifed){
        const UserSub = {
          id:User.id,
          email:User.email
        }
        const secret = process.env.JWT_SECRET;
        const token = jwt.sign(UserSub, secret, {
           expiresIn: "1h"
        })
      res.setHeader("Set-Cookie",`dawn-jwt=${token}; HttpOnly; Path=/; Max-Age=86400; SameSite=Strict${process.env.NODE_ENV === "production" ? "; Secure" : ""}`);
        res.status(200).json({ user:User,jwt:token })
      }
    }else{
      res.status(200).json({
        msg: "Wrong Credentials",
      });
    }
  }else{
    return res.status(405).json({msg:"Method Not Allowed"})
  }
}