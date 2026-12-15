
import { describe, expect, it } from "vitest";
import { recommendModels } from "./recommendationEngine";
import { pricingCatalog } from "../data/pricingCatalog";
import { modelTiers } from "../data/modelTiers";
import { createWorkload } from "../types/workload";

describe("Recommendation engine", () => {
  const baseWorkload = {
    ...createWorkload(),
    name: "Support chatbot",
    provider: "openai",
    model: "gpt-6.3-astra",
    requestsPerMonth: 100_000,
    inputTokens: 1000,
    outputTokens: 500,
    cachedInputPercentage: 0,
    batchEligiblePercentage: 0,
    taskType: "chat" as const,
    qualityRequirement: "good_enough" as const,
  };

  it("returns no more than three recommendations by default", () => {
    const results = recommendModels(
      baseWorkload,
      pricingCatalog,
      modelTiers
    );

    expect(results.length).toBeLessThanOrEqual(3);
  });

  it("does not recommend the currently selected model", () => {
    const results = recommendModels(
      baseWorkload,
      pricingCatalog,
      modelTiers
    );

    expect(
      results.some(
        (item) =>
          item.provider === baseWorkload.provider &&
          item.modelId === baseWorkload.model
      )
    ).toBe(false);
  });

  it("only returns alternatives with positive estimated savings", () => {
    const results = recommendModels(
      baseWorkload,
      pricingCatalog,
      modelTiers
    );

    expect(
      results.every((item) => item.monthlySavings > 0)
    ).toBe(true);
  });

  it("does not recommend lower quality tiers for frontier workloads", () => {
    const workload = {
      ...baseWorkload,
      qualityRequirement: "frontier" as const,
    };

    const results = recommendModels(
      workload,
      pricingCatalog,
      modelTiers
    );

    expect(
      results.every((item) => item.qualityTier === "frontier")
    ).toBe(true);
  });

  it("only recommends models supporting the requested task", () => {
    const workload = {
      ...baseWorkload,
      taskType: "agentic" as const,
    };

    const results = recommendModels(
      workload,
      pricingCatalog,
      modelTiers
    );

    const validModels = modelTiers
      .filter((tier) => tier.supportedTasks.includes("agentic"))
      .map((tier) => `${tier.provider}/${tier.modelId}`);

    expect(
      results.every((item) =>
        validModels.includes(`${item.provider}/${item.modelId}`)
      )
    ).toBe(true);
  });

  it("sorts recommendations from lowest to highest estimated cost", () => {
    const results = recommendModels(
      baseWorkload,
      pricingCatalog,
      modelTiers
    );

    for (let index = 1; index < results.length; index++) {
      expect(results[index].monthlyCost).toBeGreaterThanOrEqual(
        results[index - 1].monthlyCost
      );
    }
  });

  it("includes a rationale for each recommendation", () => {
    const results = recommendModels(
      baseWorkload,
      pricingCatalog,
      modelTiers
    );

    expect(
      results.every((item) => item.rationale.trim().length > 0)
    ).toBe(true);
  });

  it("returns an empty list when the requested limit is zero", () => {
    const results = recommendModels(
      baseWorkload,
      pricingCatalog,
      modelTiers,
      0
    );

    expect(results).toEqual([]);
  });

  it("rejects a negative recommendation limit", () => {
    expect(() =>
      recommendModels(
        baseWorkload,
        pricingCatalog,
        modelTiers,
        -1
      )
    ).toThrow("Recommendation limit must be a non-negative integer.");
  });

  it("respects a custom recommendation limit", () => {
    const results = recommendModels(
      baseWorkload,
      pricingCatalog,
      modelTiers,
      1
    );

    expect(results.length).toBeLessThanOrEqual(1);
  });
});
