import { connectToDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request, context) {
  try {
    const { id } = await context.params;
    const db = await connectToDB();

    const [rows] = await db.query("SELECT * FROM bankdetails WHERE id = ?", [
      id,
    ]);

    if (rows.length === 0) {
      return NextResponse.json({ error: "Record not found" }, { status: 404 });
    }

    return NextResponse.json(rows); // returns array of 1 record
  } catch (error) {
    console.error("Error fetching bank record:", error);
    return NextResponse.json(
      { error: "Failed to fetch record" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, context) {
  try {
    const { id } = await context.params;
    const db = await connectToDB();

    // Validate ID
    if (!id) {
      throw new Error("ID not provided");
    }

    // Delete query
    await db.query("DELETE FROM bankdetails WHERE id = ?", [id]);
    console.log("Deleted record with ID:", id);

    return NextResponse.json({ message: "Deleted Successfully!" });
  } catch (e) {
    console.error("Error deleting bank record:", e.message);
    return NextResponse.json(
      { error: e.message || "Failed to delete" },
      { status: 500 }
    );
  }
}



export async function PUT(request, context) {
  try {
    const { id } = await context.params;
    const body = await request.json(); // updated data
    const db = await connectToDB();

    await db.query(
      "UPDATE bankdetails SET party=?, banknm=?, address=?, ifsccode=?, accno=?, city=? WHERE id=?",
      [body.party, body.banknm, body.address, body.ifsccode, body.accno, body.city, id]
    );

    console.log("Updated record with ID:", id);
    return NextResponse.json({ message: "Updated Successfully!" });
  } catch (error) {
    console.error("Update error:", error);
    return NextResponse.json({ error: "Failed to update record" }, { status: 500 });
  }
}