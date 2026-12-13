import { NextApiRequest, NextApiResponse } from "next"
import { ProductService } from "../service/product.service"




class ProductControllerClass{
    private productService
    constructor(){
        this.productService = new ProductService()
    }
    async getAll(res:NextApiResponse){
        const Products = await this.productService.getAll()
        if(Products){
          return res.status(200).json({
            products:Products
          });
        }else{
          return res.status(401).json({msg:"Content Not Found"})
        }
    }
    async getOne(id:number,res:NextApiResponse){
        const Product = await this.productService.getOne(id)
        if(Product){
          return res.status(200).json({
            product:Product  
          });
        }else{
          return res.status(401).json({msg:"Content Not Found"})
        }
    }
     async update(req:NextApiRequest,res:NextApiResponse){
        const Product = await this.productService.update(req)
        return res.status(200).json({
            msg: "Product Updated",
            product: Product,
        });
    }
}

export const ProductController = new ProductControllerClass()