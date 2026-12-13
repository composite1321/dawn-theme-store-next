  import type { NextApiRequest, NextApiResponse} from "next";
import { ProductController } from "../../controllers/product.controller";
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
          const id = Number(req.query.id)
          return await ProductController.getOne(id,res)          
          case 'all':
            return await ProductController.getAll(res)
          default:
            return res.status(404).json({msg:"Content Not Found"})
      }
    }
  }