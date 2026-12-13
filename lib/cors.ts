

import { NextApiRequest, NextApiResponse } from "next";

const allowedOrigins = [
  "http://localhost:3000",
  "https://yourdomain.com",
];

export function cors(
  req: NextApiRequest,
  res: NextApiResponse
): boolean {
  const origin = req.headers.origin;

  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
    res.setHeader(
      "Access-Control-Allow-Headers",
      "Content-Type, Authorization"
    );
    res.setHeader("Vary", "Origin");
  }

  if (req.method === "OPTIONS") {
    if (!origin || !allowedOrigins.includes(origin)) {
      res.status(403).end();
      return true;
    }

    res.status(204).end();
    return true;
  }

  return false;
}
