
import { Router } from "express";
import { submitLead } from "../controllers/lead.controller";
import { leadLimiter } from "../middleware/leadLimiter";

const router = Router();

router.post("/", leadLimiter, submitLead);

export default router;
