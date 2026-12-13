import { NextApiRequest, NextApiResponse } from "next";
import { UserService } from "../service/user.service";
import { IMSub } from "../models/sub.model";


class UserControllerClass{
    private userService
    constructor(){
        this.userService = new UserService()
    }
    async getAll(res:NextApiResponse){
        const Users = await this.userService.getAll()
         if(Users){
          return res.status(200).json({
            users:Users
          });
        }else{
          return res.status(401).json({msg:"Content Not Found"})
        }
    }
    async getOne(sub:IMSub,res:NextApiResponse){
        const User = this.userService.getOne(sub)
        if(User){
          return res.status(200).json({
            user:User  
          });
        }else{
          return res.status(401).json({msg:"Content Not Found"})
        }
             
    }
    async update(req:NextApiRequest,res:NextApiResponse,hash:string,role:string){
        const User = await this.userService.update(req,hash,role)
        return res.status(200).json({
            msg: "User Updated",
            user: User,
          });
    }
     async updateProfile(req:NextApiRequest,res:NextApiResponse){
        const User = await this.userService.updateProfile(req,req.body.isAdmin,req.body.isStaff)
        return res.status(200).json({
            msg: "User Updated",
            user: User,
          })
    }
}


export const UserController = new UserControllerClass()