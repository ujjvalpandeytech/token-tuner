import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import intakeRoutes from "./routes/intake.routes.js";
import reportRoutes from "./routes/report.routes";
import leadRoutes from "./routes/lead.routes";
import { checkDatabaseConnection } from "./services/database.service";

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
app.use("/api/reports", reportRoutes);
app.use("/api/leads", leadRoutes);

app.get("/api/health/database", async (_req, res) => {
  try {
    const result = await checkDatabaseConnection();
    res.status(200).json(result);
  } catch (error) {
    res.status(503).json({
      connected: false,
      message:
        error instanceof Error
          ? error.message
          : "Database connection failed.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});