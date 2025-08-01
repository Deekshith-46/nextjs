import comments from "./data";
export async function GET(req){
    const searchParams = req.nextUrl.searchParams;
    const query = searchParams.get('query')
    console.log(query);
    const filteredComment = query ? comments.filter(comment => comment.text.includes(query)) : comments;

    return Response.json(filteredComment);
}

export async function  POST(req) {
    const comment = await req.json();
    console.log(comment);
    const newComment = {
        id: comments.length + 1,
        text: comment.text
    }
    comments.push(newComment);
    return new Response(JSON.stringify(newComment),{
        // headers:{'Content-Type': 'application/json'},
        status:200
    })
}