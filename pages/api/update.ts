
import type { NextApiRequest, NextApiResponse } from "next";
import { db } from "@/prisma/db";
import * as argon2 from "argon2";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ msg: "Method not allowed" });
  }

  try {
    let role = "user";

    const CurrentUser = await db.orm.public.User.first({
      id: req.body.id,
    });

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

          const User = await db.orm.public.User
            .where({ id: req.body.id })
            .update({
              ...req.body,
              password: hash,
              role: role,
            });

          return res.status(200).json({
            msg: "User Updated",
            user: User,
          });
        }

        return res.status(403).json({
          msg: "You're not allowed to do this operation",
        });
      }

      case "product": {
        if (role === "admin" || role === "staff") {
          const Product = await db.orm.public.User
            .where({ id: req.body.id })
            .update({ ...req.body });

          return res.status(200).json({
            msg: "User Updated",
            product: Product,
          });
        }

        return res.status(403).json({
          msg: "You're not allowed to do this operation",
        });
      }

      case "cart": {
        if (role === "admin" || role === "staff") {
          const Cart = await db.orm.public.User
            .where({ id: req.body.id })
            .update({ ...req.body });

          return res.status(200).json({
            msg: "User Updated",
            cart: Cart,
          });
        }

        return res.status(403).json({
          msg: "You're not allowed to do this operation",
        });
      }

      case "profile": {
        const User = await db.orm.public.User
          .where({ id: req.body.id })
          .update({ ...req.body });
        return res.status(200).json({
          msg: "User Updated",
          profile: User,
        });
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
