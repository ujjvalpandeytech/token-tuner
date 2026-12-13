
import { describe, it, expect } from "vitest";
import {
  calculateWorkloadCost,
  calculateTotalCost,
} from "./costEngine";
import type { Workload } from "../types/workload";
import type { ModelPricing } from "../data/pricingCatalog";

const testWorkload: Workload = {
  id: "test-1",
  name: "Customer Support Chatbot",
  provider: "openai",
  model: "test-model",
  requestsPerMonth: 1_000_000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "chat",
  qualityRequirement: "good_enough",
  cachedInputPercentage: 20,
  batchEligiblePercentage: 10,
};

const testPricing: ModelPricing[] = [
  {
    provider: "openai",
    modelId: "test-model",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.5,
    batchDiscountPercent: 50,
    currency: "USD",
    sourceUrl: "https://example.com/test-pricing",
    checkedAt: "2026-12-13",
  },
];

describe("Cost Calculation Engine", () => {
  it("calculates regular and cached input costs correctly", () => {
    const result = calculateWorkloadCost(
      testWorkload,
      testPricing
    );

    expect(result.standardInputCost).toBeCloseTo(1600);
    expect(result.cachedInputCost).toBeCloseTo(100);
  });

  it("calculates output token cost correctly", () => {
    const result = calculateWorkloadCost(
      testWorkload,
      testPricing
    );

    expect(result.outputCost).toBeCloseTo(5000);
  });

  it("applies batch discount only to eligible requests", () => {
    const result = calculateWorkloadCost(
      testWorkload,
      testPricing
    );

    // Pre-batch cost = 1600 + 100 + 5000 = 6700
    // Eligible share = 10%; discount = 50%
    // Savings = 6700 * 0.10 * 0.50 = 335
    expect(result.batchSavings).toBeCloseTo(335);
  });

  it("does not count caching and batch savings twice", () => {
    const result = calculateWorkloadCost(
      testWorkload,
      testPricing
    );

    // 6700 - 335 = 6365
    expect(result.monthlyCost).toBeCloseTo(6365);
  });

  it("throws an error when model pricing is unavailable", () => {
    expect(() =>
      calculateWorkloadCost(testWorkload, [])
    ).toThrow("Pricing unavailable");
  });

  it("calculates total monthly and annual costs", () => {
    const result = calculateTotalCost(
      [testWorkload, { ...testWorkload, id: "test-2" }],
      testPricing
    );

    expect(result.totalMonthlyCost).toBeCloseTo(12730);
    expect(result.totalAnnualCost).toBeCloseTo(152760);
    expect(result.breakdown).toHaveLength(2);
  });

  it("does not apply a batch discount when no discount is configured", () => {
    const pricingWithoutBatch: ModelPricing[] = [
      {
        ...testPricing[0],
        batchDiscountPercent: undefined,
      },
    ];

    const result = calculateWorkloadCost(
      testWorkload,
      pricingWithoutBatch
    );

    expect(result.batchSavings).toBe(0);
    expect(result.monthlyCost).toBeCloseTo(6700);
  });
});
