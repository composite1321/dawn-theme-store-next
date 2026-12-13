import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";
import { db } from "@/prisma/db";
export const authMiddleware = async(request:NextRequest) => {
  
  const apiToken = request.headers.get("x-dawn-jwt");

  if (!apiToken) {
    return NextResponse.json(
      { message: "Unauthorized: Token missing" },
      { status: 401 },
    );
  }

  try {
    const user = jwt.verify(apiToken, process.env.JWT_SECRET!);

    const email = user.email;

    if (!email) {
      return NextResponse.json(
        { message: "Invalid token: Email missing" },
        { status: 401 },
      );
    } else {
      const User = await db.orm.public.User.first({ email: email });
      if (User) {
        return NextResponse.next();
      } else {
        return NextResponse.json({ msg: "User not found" }, { status: 401 });
      }
    }
  } catch (err) {
    return NextResponse.json(
      { msg: "Unauthorized: Invalid or expired token", err },
      { status: 401 },
    );
  }
};
