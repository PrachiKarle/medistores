import { connectToDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const db = await connectToDB();
    const [rows] = await db.query("SELECT* FROM purchasedetails");
    return Response.json(rows);
  } catch (err) {
    return Response.json({ error: err.message });
  }
}

export async function POST(req) {
  try {
    const db = await connectToDB();
    const body = await req.json();
    await db.query(
      "insert into purchasedetails(productName,	customerName,	orderDate,	orderQuantity,	deliveryAddress,	billNumber,	billDate,	productMRP,	productSaleRate,	gstAmount,discountAmount,	totalAmount,	paymentMethod,	scheme,	unitOfMeasure,	transportId	) values(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
      [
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
      ]
    );
    return NextResponse({message:"Purchase detail added!"});
  } catch (err) {
    return Response.json({ error: err.message });
  }
}
