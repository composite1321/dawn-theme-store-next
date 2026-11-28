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
        const Product = await db.orm.public.User.first({ id:Number(req.query.id) })
        if(Product){
          res.status(200).json({
            product:Product  
          });
        }else{
          res.status(401).json({msg:"Content Not Found"})
        }
        break
      case 'all':
        const Products = await db.orm.public.Product.all()
         if(Products){
          res.status(200).json({
            products:Products
          });
        }else{
          res.status(401).json({msg:"Content Not Found"})
        }
    }
    res.status(500).json({msg:"Error Internal"})    
    }
}