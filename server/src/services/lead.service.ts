
import { supabase } from "../config/supabase";
import type { CreateLeadInput } from "../schemas/lead.schema";

export async function createLead(input: CreateLeadInput) {
  let reportId: string | null = null;

  // Resolve the public report UUID to the internal database ID.
  if (input.publicReportId) {
    const { data: report, error: reportError } = await supabase
      .from("reports")
      .select("id")
      .eq("public_id", input.publicReportId)
      .single();

    if (reportError || !report) {
      throw new Error("REPORT_NOT_FOUND");
    }

    reportId = report.id;
  }

  const email = input.email.toLowerCase();

  // Avoid duplicate leads for the same email and report.
  let existingQuery = supabase
    .from("leads")
    .select("id")
    .eq("email", email);

  existingQuery = reportId
    ? existingQuery.eq("report_id", reportId)
    : existingQuery.is("report_id", null);

  const { data: existing, error: lookupError } =
    await existingQuery.maybeSingle();

  if (lookupError) {
    throw new Error(`Unable to check existing lead: ${lookupError.message}`);
  }

  if (existing) {
    return { created: false };
  }

  const { error } = await supabase.from("leads").insert({
    email,
    report_id: reportId,
  });

  if (error) {
    throw new Error(`Unable to save lead: ${error.message}`);
  }

  return { created: true };
}
