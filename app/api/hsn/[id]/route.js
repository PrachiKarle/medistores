import { connectToDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req, context) {
  try {
    const { id } = await context.params;
    if (!id) {
      throw new Error("ID is not found!!");
    }
    const db = await connectToDB();
    const [rows] = await db.query("select* from hsn where id=?", [id]);
    return NextResponse(rows);
  } catch (err) {
    return NextResponse({ error: err.message });
  }
}

export async function DELETE(req, context) {
  try {
    const { id } = await context.params;
    if (!id) {
      throw new Error("ID is not found!!");
    }
    const db = await connectToDB();
    await db.query("delete from hsn where id=?", [id]);
    return NextResponse({ message: "HSN detail deleted!!" });
  } catch (err) {
    return NextResponse({ error: err.message });
  }
}


export async function PUT(req,context){
    try{
        const {id}=await context.params;
         if (!id) {
           throw new Error("ID is not found!!");
        }
        const db=await connectToDB();
        const {hsnCategory,	hsnValue}=await req.json();
        await db.query("update hsn set hsnCategory=?,hsnValue=? where id=?",[hsnCategory,hsnValue,id])
        return NextResponse({message:"HSN data updated!!"});
    }
    catch(err){
        return NextResponse({ error: err.message });
    }
}
