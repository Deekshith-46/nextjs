import { headers, cookies } from "next/headers"
export async function GET(req) {

    //Method -1 to receive Bearer Token

    // const reqHeaders = new Headers(req.headers);
            or
    const reqHeaders = req.headers;
    const bearerToken = reqHeaders.get('authorization')
    console.log(bearerToken);
    // console.log(reqHeaders);

    //Method -2 to receive

    // const headersList = await headers();
    // console.log(headersList.get('authorization'));
    
    //Method -1 for cookies through headers
    // const theme = req.cookies.get('theme');
    // console.log(theme.value);
    

    //Method-2 through importing cookies
    const cookieStore = await cookies();
    const dat = cookieStore.set('result','20');
    console.log(dat.get('result'));
    
    return new Response('<h1>Profile API Data <h1>', {
        headers:{
            'Content-Type':'text/html',
            'Set-Cookie':'theme=dark'
        }
    })
}