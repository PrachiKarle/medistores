import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/db";

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const db = await connectToDB();

    await db.query("DELETE FROM userProfile WHERE id = ?", [id]);
    return NextResponse.json({ message: "Profile deleted successfully!" });
  } 
  catch (error) {
    console.error("Delete Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
