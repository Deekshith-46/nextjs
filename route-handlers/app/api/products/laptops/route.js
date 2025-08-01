import { DBconnection } from "@/app/utils/config/db";
import LaptopModal from "@/app/utils/models/laptop";
import { NextResponse } from "next/server";

const ConnectDB = async()=>{
    await DBconnection();
}

ConnectDB();


export async function GET() {
    const laptopData = await LaptopModal.find({})
    return NextResponse.json(laptopData)
}

export async function POST(request) {
    const {lapName, lapModel, lapPrice} = await request.json();
    await LaptopModal.create({lapName, lapModel, lapPrice});
    return NextResponse.json({success:'Laptop added successfully'}) 
}

export async function PUT(request) {
    const {searchParams} = new URL(request.url);
    const laptopId = searchParams.get("laptopId");
    console.log(laptopId);

    const {lapName,lapModel, lapPrice} = await request.json();
    await LaptopModal.findByIdAndUpdate(laptopId, {lapName, lapModel, lapPrice});

    return NextResponse.json({message:'laptop updated successfully'})
    
}

export async function DELETE(request) {
    const { searchParams } = new URL(request.url);
    const laptopId = searchParams.get("laptopId");
    console.log(laptopId);

    await LaptopModal.findByIdAndDelete(laptopId)
    return NextResponse.json({message:"Laptop product deleted successfully"})
}