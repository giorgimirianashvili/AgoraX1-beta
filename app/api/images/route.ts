import { NextResponse } from "next/server";

export async function GET(request: Request) {
  console.log("images");
  const images = await fetch("http://localhost:3000/products/imgs", {
    method: "POST",
  }).then((res) => res.json());
  console.log("images 1 ", images);
  // console.log('images',images1);
  return NextResponse.json({ images: images });
}
