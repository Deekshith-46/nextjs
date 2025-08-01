import LaptopModal from "@/app/utils/models/laptop";
import { NextResponse } from "next/server";

export async function GET(request, context){
    const {id} = context.params;
    console.log(id);
    
    const productRecord = await LaptopModal.findById(id);
    return NextResponse.json({productRecord})
}