import { NextRequest, NextResponse } from 'next/server';
import { authMiddleware } from './middleware/auth.middleware';

export function proxy(req: NextRequest) {
     const pathname = req.nextUrl.pathname
     if(pathname.startsWith('/api')){
        return authMiddleware(req)
     }
}

export const config = {
  matcher: [
    '/api/routes/main/:path*'
    ],
};