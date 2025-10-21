import { connectToDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const db = await connectToDB();
    const [rows] = await db.query("SELECT* FROM bankdetails");
    return NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json({ error: err.message });
  }
}


export async function POST(req) {
  try {
    const db = await connectToDB();

    const { party, bank, address, ifsc, accno, city } = await req.json();

    await db.query(
      "INSERT INTO bankdetails(party, banknm, address, ifsccode, accno, city) VALUES (?, ?, ?, ?, ?, ?)",
      [party, bank, address, ifsc, accno, city]
    );


    return NextResponse.json({ message: "Added Successfully!!" });
  } catch (err) {
    return NextResponse.json({ error: err.message });
  }
}
