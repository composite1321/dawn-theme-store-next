import type { NextApiRequest, NextApiResponse } from "next";
import { db } from '@/prisma/db'
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "POST") {
    return res.status(405).json({ msg: "Method not allowed" });
  }
  if(req.method === "GET"){
    switch(req.query.type){
      case 'one':
        const Cart = await db.orm.public.Cart.first({ id:Number(req.query.id) })
        if(Cart){
          res.status(200).json({
            cart:Cart  
          });
        }else{
          res.status(401).json({msg:"Content Not Found"})
        }
        break
      case 'all':
        const Carts = await db.orm.public.Cart.all()
         if(Carts){
          res.status(200).json({
            carts:Carts
          });
        }else{
          res.status(401).json({msg:"Content Not Found"})
        }
    }
    res.status(500).json({msg:"Error Internal"})    
    }
}