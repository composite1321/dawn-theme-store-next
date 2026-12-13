import { NextApiRequest, NextApiResponse } from "next"
import { CartService } from "../service/cart.service"



class CartControllerClass{
    private cartService
    constructor(){
        this.cartService = new CartService()
    }
    async getAll(res:NextApiResponse){
        const Carts = await this.cartService.getAll()
        if(Carts){
          return res.status(200).json({
            carts:Carts
          });
        }else{
          return res.status(401).json({msg:"Content Not Found"})
        }
    }
    async getOne(id:number,res:NextApiResponse){
        const Cart = await this.cartService.getOne(id)
        if(Cart){
          return res.status(200).json({
            cart:Cart  
          });
        }else{
          return res.status(401).json({msg:"Content Not Found"})
        }
    }
    async update(req:NextApiRequest,res:NextApiResponse){
        const Cart = await this.cartService.update(req)
        return res.status(200).json({
            msg: "Cart Updated",
            cart: Cart,
        });
    }
}

export const CartController = new CartControllerClass()