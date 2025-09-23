import { getToken } from "next-auth/jwt";
import { getSession } from "next-auth/react";
import { NextRequest, NextResponse } from "next/server";


export default async function middleware(req: NextRequest) {

  
 const jwt = await  getToken({req});
if (jwt){

return NextResponse.next();

}
    return NextResponse.redirect(`${process.env.MY_DOMAIN}/login`);
}

export const config = {
    matcher: ['/cart:path*']

};