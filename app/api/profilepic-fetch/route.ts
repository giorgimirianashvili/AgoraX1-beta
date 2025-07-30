import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const request0 = await request.json();
  const res0 = await fetch(
    `http://localhost:3000/auth/image/${request0.identifier}`,
  );
  console.log(request);
  const res1 = await res0.blob();
  return NextResponse.json({ res1 });
}
