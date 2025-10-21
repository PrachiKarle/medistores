import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/db";

export async function GET(req) {
  try {
    const db = await connectToDB();
    const [rows] = await db.query("SELECT* FROM productdetails");
    return Response.json(rows);
  } catch (err) {
    return Response.json({ error: err.message });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();

    const connection = await connectToDB();
    const query = `
      INSERT INTO productdetails
      (productName, description, scientificName, batchNumber, mrp, sellRate, manufacturer, manufactureDate, expiryDate,
       drugContent, packingDescription, replacement, discountAllow, dpcoProduct, availableQuantity, minQuantity, maxQuantity,
       drugGroup, unit, categoryId, calc, mrmethod,hsn)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?)
    `;

    const values = [
      body.prodNm,
      body.desc,
      body.sciNm,
      body.batchno,
      body.mrp,
      body.sellrate,
      body.manufacturer,
      body.manudate,
      body.expdate,
      body.drugcontent,
      body.packdesc,
      body.replace,
      body.discount,
      body.dpprod,
      body.quant,
      body.minquant,
      body.maxquant,
      body.drug,
      body.unit,
      body.catid,
      body.calc,
      body.mrmethod,
      body.hsn
    ];

    await connection.query(query, values);
    await connection.end();

    return NextResponse.json({ message: "Product added successfully!" });
  } catch (err) {
    console.error("Error inserting product:", err);
    return NextResponse.json(
      { error: "Failed to add product" },
      { status: 500 }
    );
  }
}
