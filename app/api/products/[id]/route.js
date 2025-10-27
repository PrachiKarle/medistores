import { connectToDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request, context) {
  try {
    const db = await connectToDB();
    const { id } = await context.params;
    if (!id) {
      throw new error("ID is not found!!");
    }
    const [rows] = await db.query("select* from productdetails where id=?", [
      id,
    ]);
    console.log(rows);
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message });
  }
}

export async function DELETE(request, context) {
  try {
    const { id } = context.params;

    if (!id) {
      throw new Error("ID is not found!!");
    }

    const db = await connectToDB();
    const [result] = await db.query("DELETE FROM productdetails WHERE id = ?", [
      id,
    ]);

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { message: "No record found with this ID." },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Deleted successfully!" });
  } catch (error) {
    console.log("Delete Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request, context) {
  try {
    const { id } = await context.params;
    if (!id) {
      throw new Error("ID is not found!!");
    }
    const db = await connectToDB();
    const {
      prodNm,
      desc,
      sciNm,
      batchno,
      mrp,
      sellrate,
      manufacturer,
      manudate,
      expdate,
      drugcontent,
      packdesc,
      replace,
      discount,
      dpprod,
      quant,
      maxquant,
      minquant,
      drug,
      unit,
      catid,
      calc,
      srmethod,
      hsn,
    } = await request.json();

    await db.query(
      `UPDATE productdetails SET
        productName = ?,
        description = ?,
        scientificName = ?,
        batchNumber = ?,
        mrp = ?,
        sellRate = ?,
        manufacturer = ?,
        manufactureDate = ?,
        expiryDate = ?,
        drugContent = ?,
        packingDescription = ?,
        replacement = ?,
        discountAllow = ?,
        dpcoProduct = ?,
        availableQuantity = ?,
        minQuantity = ?,
        maxQuantity = ?,
        drugGroup = ?,
        unit = ?,
        categoryId = ?,
        hsn = ?,
        calc = ?,
        mrmethod = ?
      WHERE id = ?`,
      [
        prodNm,
        desc,
        sciNm,
        batchno,
        mrp,
        sellrate,
        manufacturer,
        manudate,
        expdate,
        drugcontent,
        packdesc,
        replace,
        discount,
        dpprod,
        quant,
        maxquant,
        minquant,
        drug,
        unit,
        catid,
        calc,
        srmethod,
        hsn,
        id,
      ]
    );
    return NextResponse.json({ message: "Products data updated!!" });
  } catch (err) {
    return NextResponse.json({ error: err.message });
  }
}
