import { NextRequest } from "next/server";
import { authMiddleware } from "./middleware/auth.middleware";
    export async function proxy(request: NextRequest) {
        const path = request.nextUrl.pathname

        if(path.startsWith("/api")){
            return authMiddleware(request)
        }

    }

    export const config = {
    matcher: [
            "/api/cart",
            "/api/checkout",
            "/api/user",
            "/api/product",
        ],
    };