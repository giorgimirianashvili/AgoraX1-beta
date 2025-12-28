import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ success: true });

  // Set cookie with 1 year expiration
  response.cookies.set("cookieConsent", "declined", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 365 * 24 * 60 * 60, // 1 year
      path: '/'
  });

  return response;
}
