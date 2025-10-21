import { connectToDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req, context) {
  try {
    const db = await connectToDB();
    const { id } = await context.params;
    const [rows] = await db.query("select* from salesdetails where id=?", [id]);
    return NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json({ error: err.message });
  }
}

export async function DELETE(req, context) {
  try {
    const db = await connectToDB();
    const { id } = await context.params;
    await db.query("delete from salesdetails where id=?", [id]);
    return NextResponse.json({ message: "Sales detail deleted!!" });
  } catch (err) {
    return NextResponse.json({ error: err.message });
  }
}

export async function PUT(req, context) {
  try {
     const { id } = await context.params;
    const db = await connectToDB();
    const body = await req.json();
    const values = [
      body.prodNm,
      body.custNm,
      body.oDate,
      body.oQuant,
      body.delAdd,
      body.billNo,
      body.bDate,
      body.mrp,
      body.saleRate,
      body.payMeth,
      body.scheme,
      body.measure,
      body.tranpt,
      id
    ];
    await db.query("update salesdetails set prodNm=?,custNm=?,oDate=?,oQuant=?,delAdd=?,billNo=?,bDate=?,mrp=?,saleRate=?,payMeth=?,scheme=?,measure=?,tranpt=? where id=?",values);
    return NextResponse({message:"Updated Successfully!"});
  } catch (err) {
    return NextResponse.json({ error: err.message });
  }
}
