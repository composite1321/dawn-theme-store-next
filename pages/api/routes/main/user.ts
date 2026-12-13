import type { NextApiRequest, NextApiResponse } from "next";
import jwt from 'jsonwebtoken'
import { UserController } from '../../controllers/user.controller'
import { cors } from "@/lib/cors";
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
    if(cors(req,res)) return
  
  if (req.method === "POST") {
    return res.status(405).json({ msg: "Method not allowed" });
  }
  if(req.method === "GET"){
    
    const header = req.headers.authorization
    const token = header?.startsWith("Bearer ") ? header.split(" ")[1] : null
    let sub = undefined

    if(token){
      sub = jwt.verify(
        token,
        process.env.JWT_SECRET!
      );
    }

    if(sub){

      switch(req.query.type){
        case 'one':
          return UserController.getOne(sub,res)
        case 'all':
            return UserController.getAll(res)
        default:
            return res.status(404).json({msg:"Bad Operation Type"})
          } 
    }else{
            return res.status(409).json({msg:"Not Authorized"})
    }
  }
}