import { connectToDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req, context) {
  try {
    const { id } = await context.params;
    if (!id) {
      return NextResponse({ error: "ID is not found!!" });
    }
    const db = await connectToDB();
    const [rows] = await db.query("select* from partydetails where id=?", [id]);
    return NextResponse(rows);
  } catch (error) {
    return NextResponse({ error: error.message });
  }
}

export async function DELETE(req, context) {
  try {
    const { id } = await context.params;
    if (!id) {
      return NextResponse({ error: "ID is not found" });
    }
    const db = await connectToDB();
    await db.query("delete from partydetails where id=?", [id]);
    return NextResponse({ message: "Party detail deleted!!" });
  } catch (error) {
    return NextResponse({ error: error.message });
  }
}


export async function PUT(req,context){
  try{
    const {id}=await context.params;
    if (!id) {
      return NextResponse({ error: "ID is not found" });
    }
     

    const db=await connectToDB();
    const body=await req.json();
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
        openingBalance=?, closingBalance=? where id=?`,values)
  }
  catch(error){
    return NextResponse({error:error.message});
  }
}
