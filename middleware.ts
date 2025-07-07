import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // const token = request.cookies.get('usertoken');
  // if(request.nextUrl.pathname === '/'){
  //     if(token?.value != 'uwu'){
  //         return NextResponse.redirect(new URL('/login', request.url));
  //     }
  // }
  const params = request.nextUrl.pathname.split("/");
  console.log("params", params);
  return NextResponse.next();
}
