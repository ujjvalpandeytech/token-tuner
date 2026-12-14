
import { Router } from "express";
import {
  createReport,
  fetchPublicReport,
} from "../controllers/report.controller";

const router = Router();

router.post("/", createReport);
router.get("/:publicId", fetchPublicReport);

export default router;
