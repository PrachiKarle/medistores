import { connectToDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req, context) {
  try {
    const { id } = context.params;
    if (!id) {
      throw new Error("ID is not found!!");
    }
    const db = await connectToDB();
    const [rows] = await db.query("select* from hsn where id=?", [id]);
    return NextResponse.json(rows[0]);
  } catch (err) {
    return NextResponse.json({ error: err.message });
  }
}

export async function DELETE(req, context) {
  try {
    const { id } =  context.params;
    if (!id) {
      throw new Error("ID is not found!!");
    }
    const db = await connectToDB();
    await db.query("delete from hsn where id=?", [id]);
    return NextResponse.json({ message: "HSN detail deleted!!" });
  } catch (err) {
    return NextResponse.json({ error: err.message });
  }
}


export async function PUT(req,context){
    try{
        const {id}= context.params;
         if (!id) {
           throw new Error("ID is not found!!");
        }
        const db=await connectToDB();
        const {hsnCategory,	hsnValue}=await req.json();
        const res=await db.query("update hsn set hsnCategory=?,hsnValue=? where id=?",[hsnCategory,hsnValue,id])
        return NextResponse.json({message:res.data.message});
    }
    catch(err){
        return NextResponse.json({ message: err.message });
    }
}
