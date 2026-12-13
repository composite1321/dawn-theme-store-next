import { db } from "@/prisma/db";
import { NextApiRequest } from "next";

export class CartService{
    async getAll(){
        return await db.orm.public.Cart.all()
    }
    async getOne(id:number){
         return await db.orm.public.Cart.first({id})
    }
    async update(req:NextApiRequest){
        return await db.orm.public.Cart.where({ id: req.body.id }).update({ ...req.body });
    }
}