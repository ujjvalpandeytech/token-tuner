
import { supabase } from "../config/supabse";
import type { CreateReportInput } from "../schemas/report.schema";

const PUBLIC_REPORT_FIELDS =
  "public_id, workloads, results, created_at, expires_at";

export async function saveReport(input: CreateReportInput) {
  const { data, error } = await supabase
    .from("reports")
    .insert({
      workloads: input.workloads,
      results: input.results,
      expires_at: new Date(
        Date.now() + 90 * 24 * 60 * 60 * 1000
      ).toISOString(),
    })
    .select(PUBLIC_REPORT_FIELDS)
    .single();

  if (error) {
    throw new Error(`Unable to save report: ${error.message}`);
  }

  return data;
}

export async function getPublicReport(publicId: string) {
  const { data, error } = await supabase
    .from("reports")
    .select(PUBLIC_REPORT_FIELDS)
    .eq("public_id", publicId)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }

    throw new Error(`Unable to retrieve report: ${error.message}`);
  }

  if (
    data.expires_at &&
    new Date(data.expires_at).getTime() <= Date.now()
  ) {
    return null;
  }

  return data;
}
