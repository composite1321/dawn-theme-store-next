import { NextApiRequest } from "next";
import { IMSub } from "../models/sub.model";
import { db } from "@/prisma/db";

export class UserService{
    async getAll(){
        return await db.orm.public.User.all()
    }
    async getOne(sub:IMSub){
         return await db.orm.public.User.first({email:sub.email})
    }
    async update(req:NextApiRequest,hash:string,role:string){
        await db.orm.public.User.where({ id: req.body.id }).update({  ...req.body,  password: hash,  role: role});
    }
    async updateProfile(req:NextApiRequest,isAdmin:boolean,isStaff:boolean){
        return await db.orm.public.User.where({ id: req.body.id }).update({ ...req.body,is_admin:isAdmin,is_staff:isStaff });
    }
}