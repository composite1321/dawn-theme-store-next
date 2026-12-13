import { db } from "@/prisma/db";
import { NextApiRequest } from "next";

export class ProductService{
    async getAll(){
        return await db.orm.public.Product.all()
    }
    async getOne(id:number){
         return await db.orm.public.Product.first({id})
    }
    async update(req:NextApiRequest){
        return await db.orm.public.Product.where({ id: req.body.id }).update({ ...req.body });
    }
}