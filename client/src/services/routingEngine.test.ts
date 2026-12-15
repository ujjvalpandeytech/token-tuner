
import { describe, expect, it } from "vitest";
import { calculateRoutingSavings } from "./routingEngine";
import type { Workload } from "../types/workload";
import type { ModelPricing } from "../data/pricingCatalog";

const workload: Workload = {
  id: "route-test",
  name: "Support chatbot",
  provider: "openai",
  model: "primary",
  requestsPerMonth: 100_000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "chat",
  qualityRequirement: "good_enough",
  cachedInputPercentage: 0,
  batchEligiblePercentage: 0,
  routingPercentage: 50,
  routingProvider: "openai",
  routingModel: "small",
};

const catalog: ModelPricing[] = [
  {
    provider: "openai",
    modelId: "primary",
    inputPerMillion: 2,
    outputPerMillion: 10,
    currency: "USD",
    sourceUrl: "https://example.com",
    checkedAt: "2026-12-15",
  },
  {
    provider: "openai",
    modelId: "small",
    inputPerMillion: 0.5,
    outputPerMillion: 2,
    currency: "USD",
    sourceUrl: "https://example.com",
    checkedAt: "2026-12-15",
  },
];

describe("Routing engine", () => {
  it("calculates savings from the routed request share", () => {
    const result = calculateRoutingSavings(workload, catalog);

    // Primary cost: $600.
    // Small-model cost for half the traffic: $62.50.
    // Primary-model cost for the other half: $300.
    expect(result.originalMonthlyCost).toBeCloseTo(600);
    expect(result.routedMonthlyCost).toBeCloseTo(362.5);
    expect(result.monthlySavings).toBeCloseTo(237.5);
  });

  it("returns unchanged cost when routing is disabled", () => {
    const result = calculateRoutingSavings(
      { ...workload, routingPercentage: 0 },
      catalog
    );

    expect(result.monthlySavings).toBe(0);
    expect(result.routedMonthlyCost).toBeCloseTo(600);
  });

  it("supports routing all requests to the selected model", () => {
    const result = calculateRoutingSavings(
      { ...workload, routingPercentage: 100 },
      catalog
    );

    expect(result.routedMonthlyCost).toBeCloseTo(125);
  });

  it("rejects routing percentages outside 0–100", () => {
    expect(() =>
      calculateRoutingSavings(
        { ...workload, routingPercentage: 120 },
        catalog
      )
    ).toThrow("Routing percentage must be between 0 and 100.");
  });

  it("requires a destination model when routing is enabled", () => {
    expect(() =>
      calculateRoutingSavings(
        { ...workload, routingModel: "" },
        catalog
      )
    ).toThrow("Select a routing provider and model.");
  });

  it("rejects routing to the same model", () => {
    expect(() =>
      calculateRoutingSavings(
        {
          ...workload,
          routingProvider: "openai",
          routingModel: "primary",
        },
        catalog
      )
    ).toThrow("Routing model must differ from the primary model.");
  });
});
