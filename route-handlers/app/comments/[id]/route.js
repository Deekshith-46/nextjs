import comments from "../data";
export async function GET(_req, {params}){
    const {id} = await params;
    console.log(id);
    
    const data = comments.find((user)=>user.id == Number(id))

    if(!data){
        return Response.json({status:501, message:'Value out of bound'})
    }
    return Response.json(data)
}

export async function PATCH(req,{params}) {
    const {id} = await params;
    const body = await req.json();
    const {text} = body;

    const index = comments.findIndex((user)=>user.id == id);
    comments[index].text = text;

    return Response.json(comments[index]);
}

export async function DELETE(req, {params}) {
    const {id} = await params;
    const data = comments.filter((user)=>user.id != id);
    return Response.json({status:201, message:data})
}