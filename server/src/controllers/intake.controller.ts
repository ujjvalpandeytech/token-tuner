
import type { Request, Response } from "express";
import { extractWorkloads } from "../services/intake.service.js";

export async function intakeController(req: Request, res: Response) {
  try {
    const { description } = req.body ?? {};

    // Validate input
    if (
      typeof description !== "string" ||
      description.trim().length < 15
    ) {
      return res.status(400).json({
        success: false,
        fallback: true,
        message:
          "Please provide at least 15 characters describing your workload.",
      });
    }

    // Enforce maximum input length
    const maxLength = Number(process.env.MAX_INTAKE_LENGTH) || 5000;

    if (description.length > maxLength) {
      return res.status(413).json({
        success: false,
        fallback: true,
        message: `Description cannot exceed ${maxLength} characters.`,
      });
    }

    // Check API key availability
    if (!process.env.GROQ_API_KEY) {
      return res.status(503).json({
        success: false,
        fallback: true,
        message: "AI intake is unavailable. Please use the manual form.",
      });
    }

    // Extract structured workload data
    const result = await extractWorkloads(description.trim());

    return res.status(200).json({
      success: true,
      data: result,
      message: "Workloads extracted. Please review all values.",
    });
  } catch (error) {
    console.error("Intake extraction failed:", error);

    return res.status(503).json({
      success: false,
      fallback: true,
      message:
        "We couldn't process your description. Please use manual entry.",
    });
  }
}
