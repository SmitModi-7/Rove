import express from "express";
import cors from "cors";
import { tripsRouter } from "./routes/trips";

const app = express();
const port = Number(process.env.PORT) || 4000;
const corsOrigin = process.env.CORS_ORIGIN || "http://localhost:3000";

app.use(
  cors({
    origin: corsOrigin,
  }),
);
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/trips", tripsRouter);

app.listen(port, () => {
  console.log(`API listening on port ${port}`);
});
