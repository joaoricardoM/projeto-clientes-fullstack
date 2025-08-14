
import express from "express";
import { pool } from "../db.js";
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { codigo, nome, cidade, cep } = req.query;
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);
    const offset = (page - 1) * limit;
    const allow = ["ID", "Codigo", "Nome", "Cidade", "CEP"];
    const sortBy = allow.includes(req.query.sortBy) ? req.query.sortBy : "ID";
    const sortDir = req.query.sortDir === "asc" ? "ASC" : "DESC";

    const where = [];
    const params = [];
    if (codigo) { where.push("Codigo LIKE ?"); params.push(`%${codigo}%`); }
    if (nome) { where.push("Nome LIKE ?"); params.push(`%${nome}%`); }
    if (cidade) { where.push("Cidade LIKE ?"); params.push(`%${cidade}%`); }
    if (cep) { where.push("CAST(CEP AS CHAR) LIKE ?"); params.push(`%${cep}%`); }

    const whereSql = where.length ? "WHERE " + where.join(" AND ") : "";
    const base = `FROM clientes ${whereSql}`;

    const [rows] = await pool.query(`SELECT SQL_CALC_FOUND_ROWS * ${base} ORDER BY ${sortBy} ${sortDir} LIMIT ? OFFSET ?`, [...params, limit, offset]);
    const [tot] = await pool.query("SELECT FOUND_ROWS() AS total");

    res.json({ data: rows, total: tot[0]?.total || 0, page, pageCount: Math.ceil((tot[0]?.total || 0) / limit) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "DB_ERROR" });
  }
});

const ALLOWED_COLS = [
  "Codigo",
  "Nome",
  "CEP",
  "Cidade",
  "UF",
  "Logradouro",
  "Bairro",
  "Complemento",
  // se não tiver essas colunas na tabela, remova daqui
];

function sanitize(body) {
  const out = {};
  for (const k of ALLOWED_COLS) {
    if (body[k] !== undefined) out[k] = body[k];
  }
  return out;
}

router.post("/", async (req, res) => {
  try {
    const data = sanitize(req.body); 
    const [r] = await pool.query("INSERT INTO clientes SET ?", [data]);
    res.json({ ID: r.insertId, ...data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "DB_ERROR" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const data = sanitize(req.body);
    await pool.query("UPDATE clientes SET ? WHERE ID = ?", [data, req.params.id]);
    res.sendStatus(200);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "DB_ERROR" });
  }
});


router.delete("/:id", async (req, res) => {
  try { await pool.query("DELETE FROM clientes WHERE ID = ?", [req.params.id]); res.sendStatus(200); }
  catch (e) { console.error(e); res.status(500).json({ error: "DB_ERROR" }); }
});

export default router;
