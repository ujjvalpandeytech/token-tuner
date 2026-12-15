
import { supabase } from "../config/supabase";
import type { CreateReportInput } from "../schemas/report.schema";

const PUBLIC_REPORT_FIELDS =
  "public_id, workloads, results, created_at, expires_at";

// Explicitly allow only fields intended to appear in public reports.
const WORKLOAD_FIELDS = [
  "name",
  "provider",
  "model",
  "requestsPerMonth",
  "inputTokens",
  "outputTokens",
  "taskType",
  "qualityRequirement",
  "cachedInputPercentage",
  "batchEligiblePercentage",
] as const;

const RESULT_FIELDS = [
  "currentMonthlyCost",
  "optimizedMonthlyCost",
  "meterlineMonthlyCost",
  "recommendations",
  "breakdown",
] as const;

const RECOMMENDATION_FIELDS = [
  "provider",
  "modelId",
  "monthlyCost",
  "monthlySavings",
  "savingsPercentage",
  "qualityTier",
  "rationale",
] as const;

const BREAKDOWN_FIELDS = [
  "workloadId",
  "workloadName",
  "provider",
  "model",
  "totalInputTokens",
  "totalOutputTokens",
  "standardInputCost",
  "cachedInputCost",
  "cacheSavings",
  "outputCost",
  "costBeforeBatch",
  "batchSavings",
  "monthlyCost",
] as const;

function pickFields(
  value: unknown,
  allowedFields: readonly string[]
): Record<string, unknown> {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value)
  ) {
    return {};
  }

  const source = value as Record<string, unknown>;
  const safe: Record<string, unknown> = {};

  for (const field of allowedFields) {
    const fieldValue = source[field];

    if (
      fieldValue === null ||
      typeof fieldValue === "string" ||
      (typeof fieldValue === "number" &&
        Number.isFinite(fieldValue))
    ) {
      safe[field] = fieldValue;
    }
  }

  return safe;
}

function sanitizeWorkloads(workloads: unknown[]) {
  return workloads.map((workload) =>
    pickFields(workload, [...WORKLOAD_FIELDS])
  );
}

function sanitizeResults(results: Record<string, unknown>) {
  const safeResults = pickFields(results, [...RESULT_FIELDS]);

  if (Array.isArray(results.recommendations)) {
    safeResults.recommendations = results.recommendations.map(
      (item: unknown) =>
        pickFields(item, [...RECOMMENDATION_FIELDS])
    );
  } else {
    safeResults.recommendations = [];
  }

  if (Array.isArray(results.breakdown)) {
    safeResults.breakdown = results.breakdown.map(
      (item: unknown) =>
        pickFields(item, [...BREAKDOWN_FIELDS])
    );
  } else {
    safeResults.breakdown = [];
  }

  return safeResults;
}

function sanitizePublicReport(data: {
  public_id: string;
  workloads: unknown;
  results: unknown;
  created_at: string;
  expires_at: string | null;
}) {
  const workloads = Array.isArray(data.workloads)
    ? sanitizeWorkloads(data.workloads)
    : [];

  const results =
    typeof data.results === "object" &&
    data.results !== null &&
    !Array.isArray(data.results)
      ? sanitizeResults(data.results as Record<string, unknown>)
      : sanitizeResults({});

  return {
    public_id: data.public_id,
    workloads,
    results,
    created_at: data.created_at,
    expires_at: data.expires_at,
  };
}

export async function saveReport(input: CreateReportInput) {
  const safeWorkloads = sanitizeWorkloads(input.workloads);
  const safeResults = sanitizeResults(input.results);

  const { data, error } = await supabase
    .from("reports")
    .insert({
      workloads: safeWorkloads,
      results: safeResults,
      expires_at: new Date(
        Date.now() + 90 * 24 * 60 * 60 * 1000
      ).toISOString(),
    })
    .select(PUBLIC_REPORT_FIELDS)
    .single();

  if (error) {
    throw new Error(`Unable to save report: ${error.message}`);
  }

  return sanitizePublicReport(data);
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

  return sanitizePublicReport(data);
}
