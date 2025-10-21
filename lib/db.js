import mysql from "mysql2/promise";

export async function connectToDB() {
  const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "medistore",
  });
  return db;
}
