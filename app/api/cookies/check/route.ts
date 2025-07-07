import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  const cookieConsent = cookieStore.get("cookieConsent");

  return NextResponse.json({
    hasConsent: !!cookieConsent,
    consent: cookieConsent?.value,
  });
}
