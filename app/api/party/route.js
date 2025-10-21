import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/db";


export async function GET(req) {
  try {
    const db = await connectToDB();
    const [rows] = await db.query("SELECT* FROM partydetails");
    return Response.json(rows);
  } catch (err) {
    return Response.json({ error: err.message });
  }
}

export async function POST(req) {
  let connection;
  try {
    const body = await req.json();

    connection = await connectToDB();

    const query = `
      INSERT INTO partydetails (
        firmName, firstName, middleName, lastName, email, faxNumber, phoneNumber,
        drugLicenseNumber, drugLicenseExpiry, gstnNumber, foodLicenseNumber,
        panNumber, address, scheme, discount, activeParty, customerType, city,
        openingBalance, closingBalance
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      body.firmnm,
      body.firstnm,
      body.midnm,
      body.lastnm,
      body.email,
      body.faxno,
      body.phoneno,
      body.licno,
      body.expdate,
      body.gstno,
      body.foodlic,
      body.pan,
      body.adrs,
      body.scheme,
      body.disc,
      body.aparty,
      body.custTp,
      body.city,
      body.openBal,
      body.closeBal,
    ];

    await connection.query(query, values);

    return NextResponse.json({ message: "Party details added successfully!" });
  } catch (err) {
    console.error("DB Error:", err.message);
    return NextResponse.json(
      { error: "Failed to add party details" },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}
