import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("Session-Token-0");
  console.log("token", token);
  console.log("ey")

  if (token === undefined) {
    if ((request.nextUrl.pathname === "/me" || request.nextUrl.pathname === "/products/upload")&& token === undefined) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    console.log('next')
    return NextResponse.next();
  }

  if (request.nextUrl.pathname === "/") {
    // if(token?.value != 'uwu'){
    //     return NextResponse.redirect(new URL('/login', request.url));
    // }
    const res0 = await fetch("http://localhost:3000/ver", {
      method: "POST",
      headers: {
        "access-token": token?.value ?? "",
        // "Access-Control-Expose-Headers": "access-token"
      },
      body: "",
    });
    console.log("res0", res0);

    const res1 = await res0.json();
    console.log("res1", res1);
    if (res1.success === true) {
      return NextResponse.redirect(new URL("/feed", request.url));
    }
    return NextResponse.next();
  }

  console.log('req->',request.nextUrl.pathname);

  // if(request.nextUrl.pathname === "/products/upload"){
  //   const res0 = await fetch("http://localhost:3000/ver", {
  //     method: "POST",
  //     headers: {
  //       "access-token": token.value ?? ""
  //     },
  //     body: ""
  //   });
  //   console.log("res1", res0);
  //   const res1 = await res0.json();
  //   if(res1.success === true){
  //     return NextResponse.next();
  //   } 
  //   return NextResponse.redirect(new URL("/", request.url));



  // }

  // const params = request.nextUrl.pathname.split("/");
  // console.log("params", params);
  // return NextResponse.next();
}
