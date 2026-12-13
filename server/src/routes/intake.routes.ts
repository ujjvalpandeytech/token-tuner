
import { Router } from "express";
import { intakeController } from "../controllers/intake.controller.js";
import { intakeLimiter } from "../middleware/intakeLimiter.js";

const router = Router();

router.post("/", intakeLimiter, intakeController);

export default router;
