import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/db";

export async function GET(req) {
  try {
    const db = await connectToDB();
    const [rows] = await db.query("SELECT* FROM productdetails");
    return NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json({ error: err.message });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    console.log(body);

    const db = await connectToDB();

    await db.query(
      `
      INSERT INTO productdetails
      (productName, description, scientificName, batchNumber, mrp, sellRate, manufacturer, manufactureDate, expiryDate,
       drugContent, packingDescription, replacement, discountAllow, dpcoProduct, availableQuantity, minQuantity, maxQuantity,
       drugGroup, unit, categoryId, calc, mrmethod,hsn)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?)
    `,
      [
        body.prodNm,
        body.desc,
        body.sciNm,
        body.batchno,
        parseInt(body.mrp),
        body.sellrate,
        body.manufacturer,
        body.manudate,
        body.expdate,
        body.drugcontent,
        body.packdesc,
        body.replace,
        body.discount,
        body.dpprod,
        parseInt(body.quant),
        parseInt(body.minquant),
        parseInt(body.maxquant),
        body.drug,
        body.unit,
        parseInt(body.catid),
        body.calc,
        body.srmethod,
        body.hsn,
      ]
    );

    return NextResponse.json({ message: "Product added successfully!" });
  } catch (err) {
    console.error("Error inserting product:", err);
    return NextResponse.json(
      { message: "Failed to add product" },
      { status: 500 }
    );
  }
}
