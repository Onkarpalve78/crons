import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cronF from "./cron.js";
const app = express();

app.use(cors());
app.use(express.json());
dotenv.config();

cronF.start();

app.get("/api/keep-alive", (_req, res) => {
  console.log(`Server alive: ${new Date().toISOString()}`);
  res.sendStatus(200);
});
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
