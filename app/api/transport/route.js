import { connectToDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const db = await connectToDB();
    const [rows] = await db.query("SELECT* FROM transportdetails");
    return NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json({ error: err.message });
  }
}

export async function POST(req) {
  try {
    const db = await connectToDB();

    const { city, transportNm, address, transportType } = await req.json();
   
    await db.query(
      "INSERT INTO transportdetails(city, transportNm, address, transportType) VALUES (?, ?, ?, ?)",
      [city, transportNm, address, transportType]
    );

    return NextResponse.json({ message: "Added Successfully!!" });
  } catch (err) {
    return NextResponse.json({ error: err.message });
  }
}
