
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export interface SaveReportPayload {
  workloads: Record<string, unknown>[];
  results: Record<string, unknown>;
}

export interface SavedReport {
  public_id: string;
  workloads: Record<string, unknown>[];
  results: Record<string, unknown>;
  created_at: string;
  expires_at: string | null;
}

interface SaveReportResponse {
  success: boolean;
  report: SavedReport;
  shareUrl: string;
}

interface GetReportResponse {
  success: boolean;
  report: SavedReport;
}

export async function saveReport(
  payload: SaveReportPayload
): Promise<SaveReportResponse> {
  const response = await axios.post<SaveReportResponse>(
    `${API_URL}/reports`,
    payload
  );

  return response.data;
}

export async function getPublicReport(
  publicId: string
): Promise<SavedReport> {
  const response = await axios.get<GetReportResponse>(
    `${API_URL}/reports/${publicId}`
  );

  return response.data.report;
}
