
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import clientesRouter from "./routes/clientes.js";
import cepRouter from "./routes/cep.js";
import { pingDb } from "./db.js";

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") || "*" }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/healthz", (_,res)=>res.status(200).json({ok:true}));
app.get("/readyz", async (_,res)=>{ try{ await pingDb(); res.status(200).json({db:true}); } catch { res.status(500).json({db:false}); } });

app.use("/clientes", clientesRouter);
app.use("/cep", cepRouter);

const swaggerDoc = JSON.parse(fs.readFileSync(path.join(__dirname,"swagger.json")));
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDoc));

app.listen(PORT, ()=>console.log("Servidor na porta "+PORT));
