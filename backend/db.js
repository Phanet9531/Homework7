// db.js
import fs from "node:fs";
import mysql from "mysql2/promise";

function readDbPassword() {
  const passwordFile = process.env.DB_PASSWORD_FILE;
  if (passwordFile) {
    return fs.readFileSync(passwordFile, "utf8").trim();
  }
  if (process.env.DB_PASSWORD) {
    return process.env.DB_PASSWORD;
  }
  throw new Error(
    "Database password is not configured. Set DB_PASSWORD_FILE or DB_PASSWORD.",
  );
}

const pool = mysql.createPool({
  host: process.env.DB_HOST || "db",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "admin_people",
  password: readDbPassword(),
  database: process.env.DB_NAME || "db_people",
  waitForConnections: true,
  connectionLimit: 10, // Adjust based on your server power
  queueLimit: 0,
});

export default pool;
