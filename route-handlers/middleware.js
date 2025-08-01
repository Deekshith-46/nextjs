import { NextResponse } from "next/server";

//Method - 1 for redirect
// export function middleware(request){
//     return NextResponse.redirect(new URL('/', request.url))
// }

// export const config ={
//     matcher: '/profile'
// }

//Method - 2 for redirect to other page and change URL also

export function middleware(request){
    if(request.nextUrl.pathname == '/profile'){
        return NextResponse.redirect(new URL('/hello', request.url))
    }
}