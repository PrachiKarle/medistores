import { connectToDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request){
    try{
        const db=await connectToDB();
        const [rows]=await db.query("select* from userprofile");
        return NextResponse.json(rows);
    }
    catch(err){
        return NextResponse.json({message:err.message})
    }
}

export async function POST(request)
{
    try{
        const db=await connectToDB();
        const {firstNm,middleNm,lastNm,mobileNo,dob,email,gender}=await request.json();
        await db.query("insert into userProfile(firstNm,middleNm,lastNm,mobileNo,dob,email,gender) values(?,?,?,?,?,?,?)",[firstNm,middleNm,lastNm,mobileNo,dob,email,gender]);
        return NextResponse.json({message:"User added!!"})
    }
    catch(err){
        return NextResponse.json({message:err.message})
    }
}