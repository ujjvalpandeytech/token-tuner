import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import intakeRoutes from "./routes/intake.routes.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "TokenTuner API is running",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/intake", intakeRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});