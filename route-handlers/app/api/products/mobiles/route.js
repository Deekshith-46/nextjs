import { DBconnection } from "@/app/utils/config/db";
import MobileModal from "@/app/utils/models/mobile.js";
import { NextResponse } from "next/server";

const ConnectDB = async()=>{
    await DBconnection();
}

ConnectDB();


export async function  GET() {
    const mobileData = await MobileModal.find({});
    return NextResponse.json({mobileData})
}
export async function POST(request) {
    const {title, model, price} = await request.json();
    await MobileModal.create({
        title, model, price
    })
    return NextResponse.json({success:'Mobile added successfully'})
}

export async function PUT(request) {
    const { searchParams } = new URL(request.url);
    const mobileId = searchParams.get("mobileId");
    console.log(mobileId);
    
     if (!mobileId) {
        return NextResponse.json({ error: "ID is required in query" }, { status: 400 });
    }
    
    const {title, model, price} = await request.json();

    await MobileModal.findByIdAndUpdate(mobileId, {title,model,price});

    return NextResponse.json({
        success:'Mobile Updated Successfully'
    })
}

export async function DELETE(request) {
    const { searchParams } = new URL(request.url);
    const mobileId = searchParams.get("mobileId");
    console.log(mobileId);

    await MobileModal.findByIdAndDelete(mobileId)
    return NextResponse.json({message:"Mobile product deleted successfully"})
}