import { connectToDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request, context) {
  try {
    const { id } = await context.params;
    if (!id) {
      throw new error("ID is not found!!");
    }
    const [rows] = await db.query("select* from productdetails where id=?", [
      id,
    ]);
    return NextResponse(rows);
  } catch (error) {
    return NextResponse({ error: error.message });
  }
}

export async function DELETE(request, context) {
  try {
    const { id } = await context.params;
    if (!id) {
      throw new error("ID is not found!!");
    }
    const db = await connectToDB();

    await db.query("delete from productdetails where id=?", [id]);

    return NextResponse({ message: "Deleted!!" });
  } catch (error) {
    return NextResponse({ error: error.message });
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
    } = await req.json();
    await db.query(
      `update productdetails set prodNm=?,
    desc=?,
    sciNm=?,
    batchno=?,
    mrp=?,
    sellrate=?,
    manufacturer=?,
    manudate=?,
    expdate=?,
    drugcontent=?,
    packdesc=?,
    replace=?,
    discount=?,
    dpprod=?,
    quant=?,
    maxquant=?,
    minquant=?,
    drug=?,
    unit=?,
    catid=?,
    calc=?,
    srmethod=?,
    hsn=?,  where id=?`,
      [
        prodNm,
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
    return NextResponse({ message: "HSN data updated!!" });
  } catch (err) {
    return NextResponse({ error: err.message });
  }
}
