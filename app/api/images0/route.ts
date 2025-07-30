import { NextResponse } from "next/server";

// export async function POST(request: Request) {
//   console.log("images");
//   const images = await fetch("http://localhost:3000/image/multiple", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application"
//     },
//     body: request
//   }).then((res) => res.json());
//   console.log("images 1 ", images);
//   // console.log('images',images1);
//   return NextResponse.json({ images: images });
// }

// export async function POST(request: Request) {
//   const fd0 = await request.formData();
//   const image0: File | null | undefined = fd0.get("file") as File | null| undefined;
//   const owner0 = fd0.get("owner") as string | null;
//   if(image0 && owner0){
//     console.log("image0", image0);
//     const formdata1 = new FormData();
//     formdata1.append("file", image0);
//     formdata1.append("owner", owner0);
//     const response = await fetch("http://localhost:3000/image", {
//       method: "POST",
//       body: formdata1,
//     });
//     const data = await response.json();
//     console.log("data", data);
//     return NextResponse.json({status: 200, message: "Image uploaded successfully"});
//   }
// }
