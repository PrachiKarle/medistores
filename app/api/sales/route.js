import { connectToDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const db = await connectToDB();
    const [rows] = await db.query("SELECT* FROM salesdetails");
    return  NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json({ error: err.message });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("Received body:", body); // <-- check what frontend sends

    const connection = await connectToDB();

    const query = `
      INSERT INTO salesdetails (
        productName, customerName, orderDate, orderQuantity, deliveryAddress,
        billNo, billDate, mrp, saleRate, paymentMethod, scheme,
        measure, transportation
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      body.prodNm,
      body.custNm,
      body.oDate,
      Number(body.oQuant), // convert to number
      body.delAdd,
      Number(body.billNo), // convert to number
      body.bDate,
      Number(body.mrp),    // convert to number
      Number(body.saleRate),
      body.payMeth,
      body.scheme,
      body.measure,
      body.tranpt,
    ];

    await connection.query(query, values);

    return NextResponse.json({ message: "salesdetails record added successfully!" });
  } catch (err) {
    console.error("POST error:", err); // <-- log full error
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

