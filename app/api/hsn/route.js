import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/db";

// POST: Add new HSN record
export async function POST(req) {
  try {
    const body = await req.json();
    const connection = await connectToDB();

    const query = `
      INSERT INTO hsn (hsnCategory, hsnValue)
      VALUES (?, ?)
    `;
    await connection.query(query, [body.hsncat, body.hsnval]);
    await connection.end();

    return NextResponse.json({ message: "HSN added successfully!" });
  } catch (err) {
    console.error("Error adding HSN:", err);
    return NextResponse.json({ error: "Failed to add HSN" }, { status: 500 });
  }
}

// GET: Fetch all HSN records
export async function GET() {
  try {
    const connection = await connectToDB();
    const [rows] = await connection.query("SELECT * FROM hsn");
    await connection.end();

    return NextResponse.json(rows);
  } catch (err) {
    console.error("Error fetching HSN:", err);
    return NextResponse.json({ error: "Failed to fetch HSN" }, { status: 500 });
  }
}

// DELETE HSN by ID
export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id"); // get id from query param

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    const connection = await connectToDB();
    const query = "DELETE FROM hsn WHERE id = ?";
    await connection.query(query, [id]);
    await connection.end();

    return NextResponse.json({ message: "HSN deleted successfully!" });
  } catch (err) {
    console.error("Error deleting HSN:", err);
    return NextResponse.json({ error: "Failed to delete HSN" }, { status: 500 });
  }
}
