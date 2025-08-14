
import mysql from "mysql2/promise";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getCA() {
  const b64 = process.env.DB_CA_BASE64;
  if (b64 && b64.trim()) {
    try { return Buffer.from(b64, "base64"); } catch {}
  }
  const p = process.env.DB_CA_PATH || path.join(__dirname, "certs", "ca.pem");
  try { return fs.readFileSync(p); } catch { return undefined; }
}

export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "banco_clientes",
  ssl: getCA() ? { ca: getCA() } : undefined,
  waitForConnections: true,
  connectionLimit: 10
});

export async function pingDb() {
  const conn = await pool.getConnection();
  await conn.ping();
  conn.release();
}
