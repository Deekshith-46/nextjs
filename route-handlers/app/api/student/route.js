import { NextResponse } from "next/server";
import { DBconnection } from "@/app/utils/config/db";

const ConnectDB = async()=>{
    await DBconnection();
}

ConnectDB();

export async function  GET() {
    return NextResponse.json({students:'All Students are Fetched'})
}