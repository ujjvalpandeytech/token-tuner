
import { describe, expect, it } from "vitest";
import { createReportSchema } from "../src/schemas/report.schema";

const validReport = {
  workloads: [
    {
      id: "workload-1",
      name: "Customer support",
      provider: "openai",
      model: "example-model",
      requestsPerMonth: 10000,
      inputTokens: 1000,
      outputTokens: 500,
      taskType: "chat",
      qualityRequirement: "good_enough",
      cachedInputPercentage: 20,
      batchEligiblePercentage: 10,
    },
  ],
  results: {
    currentMonthlyCost: 120,
    optimizedMonthlyCost: 90,
    meterlineMonthlyCost: 72,
    recommendations: [
      {
        provider: "google",
        modelId: "example-model",
        monthlyCost: 90,
        monthlySavings: 30,
        savingsPercentage: 25,
        qualityTier: "good_enough",
        rationale: "Lower estimated monthly cost.",
      },
    ],
    breakdown: [
      {
        workloadId: "workload-1",
        workloadName: "Customer support",
        provider: "openai",
        model: "example-model",
        totalInputTokens: 10000000,
        totalOutputTokens: 5000000,
        standardInputCost: 10,
        cachedInputCost: 2,
        cacheSavings: 1,
        outputCost: 20,
        costBeforeBatch: 30,
        batchSavings: 3,
        monthlyCost: 27,
      },
    ],
  },
};

describe("createReportSchema", () => {
  it("accepts a valid report", () => {
    const result = createReportSchema.safeParse(validReport);
    expect(result.success).toBe(true);
  });

  it("rejects an email field in a workload", () => {
    const payload = structuredClone(validReport);
    Object.assign(payload.workloads[0], {
      email: "private@example.com",
    });

    const result = createReportSchema.safeParse(payload);
    expect(result.success).toBe(false);
  });

  it("rejects company information in report results", () => {
    const payload = structuredClone(validReport);
    Object.assign(payload.results, {
      companyName: "Private Company",
    });

    const result = createReportSchema.safeParse(payload);
    expect(result.success).toBe(false);
  });

  it("rejects more than 20 workloads", () => {
    const payload = {
      ...validReport,
      workloads: Array.from({ length: 21 }, (_, index) => ({
        ...validReport.workloads[0],
        id: `workload-${index}`,
      })),
    };

    const result = createReportSchema.safeParse(payload);
    expect(result.success).toBe(false);
  });

  it("rejects negative request counts", () => {
    const payload = structuredClone(validReport);
    payload.workloads[0].requestsPerMonth = -100;

    const result = createReportSchema.safeParse(payload);
    expect(result.success).toBe(false);
  });

  it("rejects invalid task types", () => {
    const payload = structuredClone(validReport);
    payload.workloads[0].taskType = "unknown";

    const result = createReportSchema.safeParse(payload);
    expect(result.success).toBe(false);
  });

  it("rejects percentages above 100", () => {
    const payload = structuredClone(validReport);
    payload.workloads[0].cachedInputPercentage = 150;

    const result = createReportSchema.safeParse(payload);
    expect(result.success).toBe(false);
  });

  it("rejects negative monthly costs", () => {
    const payload = structuredClone(validReport);
    payload.results.currentMonthlyCost = -50;

    const result = createReportSchema.safeParse(payload);
    expect(result.success).toBe(false);
  });

  it("rejects invalid recommendation fields", () => {
    const payload = structuredClone(validReport);
    payload.results.recommendations[0].monthlyCost = -10;

    const result = createReportSchema.safeParse(payload);
    expect(result.success).toBe(false);
  });
});
