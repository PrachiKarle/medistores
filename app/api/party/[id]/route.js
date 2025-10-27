import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/db";

export async function GET(request, context) {
  try {
    const { id } = context.params;
    const db = await connectToDB();
    const [rows] = await db.query("SELECT * FROM partydetails WHERE id = ?", [id]);

    if (rows.length === 0) {
      return NextResponse.json({ error: "Party not found" }, { status: 404 });
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("Error fetching party:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}




export async function DELETE(request, context) {
  try {
    const { id } = context.params;

    if (!id) {
      throw new Error("ID is not found!!");
    }

    const db = await connectToDB();
    const [result] = await db.query("DELETE FROM partydetails WHERE id = ?", [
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


export async function PUT(request,context){
  try{
    const {id}= context.params;
    if (!id) {
      return NextResponse.json({ error: "ID is not found" });
    }
     

    const db=await connectToDB();
    const body=await request.json();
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
      id
    ];
    await db.query(`update partydetails set firmName=?, firstName=?, middleName=?, lastName=?, email=?, faxNumber=?, phoneNumber=?,
        drugLicenseNumber=?, drugLicenseExpiry=?, gstnNumber=?, foodLicenseNumber=?,
        panNumber=?, address=?, scheme=?, discount=?, activeParty=?, customerType=?, city=?,
        openingBalance=?, closingBalance=? where id=?`,values);
    
    return NextResponse.json({message:"Party detail updated!!"});
  }
  catch(error){
    return NextResponse.json({message:error.message});
  }
}
