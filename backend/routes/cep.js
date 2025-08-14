
import express from "express";
import axios from "axios";
const router = express.Router();

router.get("/:cep", async (req, res) => {
  try {
    const clean = String(req.params.cep).replace(/\D/g, "").slice(0,8);
    const { data } = await axios.get(`https://viacep.com.br/ws/${clean}/json/`);
    res.json(data);
  } catch (e) { console.error(e); res.status(500).json({ error: "CEP_ERROR" }); }
});

export default router;
