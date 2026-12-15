
import type { Request, Response } from "express";
import { createLeadSchema } from "../schemas/lead.schema";
import { createLead } from "../services/lead.service";

export async function submitLead(req: Request, res: Response) {
  const validation = createLeadSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address.",
    });
  }

  try {
    const result = await createLead(validation.data);

    return res.status(result.created ? 201 : 200).json({
      success: true,
      message: result.created
        ? "Email registered successfully."
        : "This email is already registered.",
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "REPORT_NOT_FOUND"
    ) {
      return res.status(404).json({
        success: false,
        message: "The associated report could not be found.",
      });
    }

    console.error("Lead submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to register your email. Please try again.",
    });
  }
}
