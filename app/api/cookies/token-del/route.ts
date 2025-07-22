import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
    // const cookieStore = await cookies();
    // const cookieConsent = cookieStore.delete("Session-Token-0");
    const response = NextResponse.json({});
    response.cookies.delete("Session-Token-0");
    return response;
  }