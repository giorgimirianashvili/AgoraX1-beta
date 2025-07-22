import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest){
    const response = NextResponse.json({success: true});
    const header0 = request.headers.get("access-token");
    console.log("header0", header0);
    if (typeof header0 === "string") {
        response.cookies.set("Session-Token-0", header0, {
            httpOnly: true,
            sameSite: "strict"
        });
        // return {success: false};
        return response;
    } else {
        response.cookies.set("Session-Response-Status", "bad", {
            httpOnly: true,
            sameSite: "strict"
        })
        return NextResponse.json({success: false});
    }
}