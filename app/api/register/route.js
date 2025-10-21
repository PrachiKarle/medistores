import { connectToDB } from "@/lib/db";
import bcrypt from "bcrypt";

export async function GET(req) {
  try {
    const db = await connectToDB();
    const [rows] = await db.query("SELECT* FROM users");
    return Response.json(rows, { status: 200 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { username, password, role } = await req.json();
    const db = await connectToDB();

    // check if user exists
    const [rows] = await db.query("SELECT * FROM users WHERE username=?", [
      username,
    ]);
    if (rows.length > 0) {
      return Response.json({ error: "User already exists" }, { status: 400 });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    await db.query(
      "INSERT INTO users (username,password, role) VALUES (?,?,?)",
      [username, hashedPassword, role]
    );

    return Response.json(
      { message: "User registered successfully" },
      { status: 201 }
    );
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
