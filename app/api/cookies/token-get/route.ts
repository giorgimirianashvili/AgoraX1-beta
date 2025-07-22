import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
    const cookieStore = await cookies();
    const cookieConsent = cookieStore.get("Session-Token-0");
  
    return NextResponse.json({
      hasConsent: !!cookieConsent,
      consent: cookieConsent?.value,
    });
  }