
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

  // Routing defaults
  routingPercentage: 0,
  routingProvider: "",
  routingModel: "",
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
  it("calculates standard and cached input costs correctly", () => {
    const result = calculateWorkloadCost(testWorkload, testPricing);

    expect(result.standardInputCost).toBeCloseTo(1600);
    expect(result.cachedInputCost).toBeCloseTo(100);
  });

  it("calculates output token cost correctly", () => {
    const result = calculateWorkloadCost(testWorkload, testPricing);

    expect(result.outputCost).toBeCloseTo(5000);
  });

  it("calculates cache savings correctly", () => {
    const result = calculateWorkloadCost(testWorkload, testPricing);

    expect(result.cacheSavings).toBeCloseTo(300);
  });

  it("applies batch savings only to eligible standard input and output costs", () => {
    const result = calculateWorkloadCost(testWorkload, testPricing);

    expect(result.batchSavings).toBeCloseTo(330);
  });

  it("does not double-count caching and batch savings", () => {
    const result = calculateWorkloadCost(testWorkload, testPricing);

    expect(result.costBeforeBatch).toBeCloseTo(6700);
    expect(result.monthlyCost).toBeCloseTo(6370);
  });

  it("does not apply batch savings when no traffic is eligible", () => {
    const workload = {
      ...testWorkload,
      batchEligiblePercentage: 0,
    };

    const result = calculateWorkloadCost(workload, testPricing);

    expect(result.batchSavings).toBe(0);
    expect(result.monthlyCost).toBeCloseTo(6700);
  });

  it("does not apply batch savings when no discount is configured", () => {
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

  it("handles 100% cached input traffic", () => {
    const workload = {
      ...testWorkload,
      cachedInputPercentage: 100,
      batchEligiblePercentage: 0,
    };

    const result = calculateWorkloadCost(workload, testPricing);

    expect(result.standardInputCost).toBe(0);
    expect(result.cachedInputCost).toBeCloseTo(500);
    expect(result.cacheSavings).toBeCloseTo(1500);
    expect(result.monthlyCost).toBeCloseTo(5500);
  });

  it("calculates monthly and annual totals", () => {
    const result = calculateTotalCost(
      [
        testWorkload,
        { ...testWorkload, id: "test-2" },
      ],
      testPricing
    );

    expect(result.totalMonthlyCost).toBeCloseTo(12740);
    expect(result.totalAnnualCost).toBeCloseTo(152880);
    expect(result.totalCacheSavings).toBeCloseTo(600);
    expect(result.totalBatchSavings).toBeCloseTo(660);
    expect(result.breakdown).toHaveLength(2);
  });

  it("throws an error when model pricing is unavailable", () => {
    expect(() =>
      calculateWorkloadCost(testWorkload, [])
    ).toThrow("Pricing unavailable");
  });

  it("rejects invalid caching percentages", () => {
    expect(() =>
      calculateWorkloadCost(
        {
          ...testWorkload,
          cachedInputPercentage: 120,
        },
        testPricing
      )
    ).toThrow("cachedInputPercentage must be between 0 and 100.");
  });

  it("rejects negative input tokens", () => {
    expect(() =>
      calculateWorkloadCost(
        {
          ...testWorkload,
          inputTokens: -1,
        },
        testPricing
      )
    ).toThrow("Invalid inputTokens");
  });
});
