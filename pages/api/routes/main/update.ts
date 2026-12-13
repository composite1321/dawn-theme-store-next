
import type { NextApiRequest, NextApiResponse } from "next";
import * as argon2 from "argon2";
import { UserController } from "../../controllers/user.controller";
import { jwt } from 'jsonwebtoken'
import { UserService } from "../../service/user.service";
import { CartController } from "../../controllers/cart.controller";
import { ProductController } from "../../controllers/product.controller";
import { cors } from "@/lib/cors";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
    if(cors(req,res)) return
  
  if (req.method !== "POST") {
    return res.status(405).json({ msg: "Method not allowed" });
  }

  try {
    let role = "user";

     const header = req.headers.authorization
    const token = header?.startsWith("Bearer ") ? header.split(" ")[1] : null
    
    
    const sub = jwt.verify(
      token,
      process.env.JWT_SECRET!
    );

    const CurrentUser = await new UserService().getOne(sub)

    if (CurrentUser?.is_admin) {
      role = "admin";
    }

    if (CurrentUser?.is_staff) {
      role = "staff";
    }

    switch (req.query.type) {
      case "user": {
        if (role === "admin" || role === "staff") {
          const hash = await argon2.hash(req.body.password, {
            type: argon2.argon2id,
            memoryCost: 65536,
            timeCost: 3,
            parallelism: 4,
            hashLength: 32,
          });
          return UserController.update(req,res,hash,role)
        }

        return res.status(403).json({
          msg: "You're not allowed to do this operation",
        });
      }

      case "product": {
        if (role === "admin" || role === "staff") {
          return ProductController.update(req,res)
        }

        return res.status(403).json({
          msg: "You're not allowed to do this operation",
        });
      }

      case "cart": {
        if (role === "admin" || role === "staff") {
          return await CartController.update(req,res)
        }

        return res.status(403).json({
          msg: "You're not allowed to do this operation",
        });
      }

      case "profile": {
        return UserController.updateProfile(req,res)
      }

      default:
        return res.status(400).json({
          msg: "You did not provide a valid operation type",
        });
    }
  } catch (err) {
    console.error("API Error:", err);

    return res.status(500).json({
      msg: "Internal server error",
    });
  }
} 
