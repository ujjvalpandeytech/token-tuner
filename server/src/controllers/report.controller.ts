
import type { Request, Response } from "express";
import {
  createReportSchema,
  publicReportIdSchema,
} from "../schemas/report.schema";
import {
  saveReport,
  getPublicReport,
} from "../services/report.service";

function getPublicReportUrl(publicId: string): string {
  const clientUrl = process.env.CLIENT_URL;

  if (!clientUrl) {
    throw new Error("CLIENT_URL is not configured.");
  }

  const baseUrl = new URL(clientUrl);

  if (
    process.env.NODE_ENV === "production" &&
    baseUrl.protocol !== "https:"
  ) {
    throw new Error("Production CLIENT_URL must use HTTPS.");
  }

  return new URL(
    `/report/${encodeURIComponent(publicId)}`,
    baseUrl
  ).toString();
}

export async function createReport(
  req: Request,
  res: Response
) {
  const validation = createReportSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid report data.",
      errors: validation.error.flatten(),
    });
  }

  try {
    const report = await saveReport(validation.data);
    const shareUrl = getPublicReportUrl(report.public_id);

    return res.status(201).json({
      success: true,
      message: "Report saved successfully.",
      report,
      shareUrl,
    });
  } catch (error) {
    console.error("Create report error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save report.",
    });
  }
}

export async function fetchPublicReport(
  req: Request,
  res: Response
) {
  res.setHeader("Cache-Control", "no-store");

  const validation = publicReportIdSchema.safeParse(
    req.params.publicId
  );

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid report ID.",
    });
  }

  try {
    const report = await getPublicReport(validation.data);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found or expired.",
      });
    }

    return res.status(200).json({
      success: true,
      report,
    });
  } catch (error) {
    console.error("Fetch report error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve report.",
    });
  }
}
