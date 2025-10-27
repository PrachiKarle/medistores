import { connectToDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const db = await connectToDB();
    const [rows] = await db.query("SELECT* FROM salesdetails");
    return NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json({ error: err.message });
  }
}

export async function POST(req) {
  try {
    const db = await connectToDB();
    const body = await req.json();
    console.log(body);
    await db.query(
      `INSERT INTO salesdetails (
        productName, customerName, orderDate, orderQuantity, deliveryAddress,
        billNumber, billDate, productMRP, productSaleRate,
        paymentMethod, scheme, unitOfMeasure, transportion
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
    return NextResponse.json({ message: "Sales detail added!" });
  } catch (err) {
    return NextResponse.json({ message: err.message });
  }
}
