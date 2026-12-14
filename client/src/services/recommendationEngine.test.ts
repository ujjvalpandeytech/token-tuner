
import { describe, expect, it } from "vitest";
import { recommendModels } from "./recommendationEngine";
import { pricingCatalog } from "../data/pricingCatalog";
import { modelTiers } from "../data/modelTiers";
import { createWorkload } from "../types/workload";

describe("Recommendation engine", () => {
  it("returns no more than three recommendations", () => {
    const workload = {
      ...createWorkload(),
      provider: "openai",
      model: "gpt-6.3-astra",
      qualityRequirement: "good_enough" as const,
      taskType: "chat" as const,
    };

    const results = recommendModels(
      workload,
      pricingCatalog,
      modelTiers,
      3
    );

    expect(results.length).toBeLessThanOrEqual(3);
  });

  it("does not recommend the currently selected model", () => {
    const workload = {
      ...createWorkload(),
      provider: "openai",
      model: "gpt-6.3-astra",
      taskType: "chat" as const,
    };

    const results = recommendModels(
      workload,
      pricingCatalog,
      modelTiers
    );

    expect(
      results.some((item) => item.modelId === workload.model)
    ).toBe(false);
  });

  it("only returns cheaper alternatives", () => {
    const workload = {
      ...createWorkload(),
      provider: "openai",
      model: "gpt-6.3-astra",
      taskType: "chat" as const,
    };

    const results = recommendModels(
      workload,
      pricingCatalog,
      modelTiers
    );

    expect(
      results.every((item) => item.monthlySavings > 0)
    ).toBe(true);
  });

  it("does not recommend basic models for frontier workloads", () => {
    const workload = {
      ...createWorkload(),
      provider: "openai",
      model: "gpt-6.3-astra",
      qualityRequirement: "frontier" as const,
      taskType: "chat" as const,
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
      ...createWorkload(),
      provider: "openai",
      model: "gpt-6.3-astra",
      taskType: "agentic" as const,
    };

    const results = recommendModels(
      workload,
      pricingCatalog,
      modelTiers
    );

    const validModels = modelTiers
      .filter((tier) => tier.supportedTasks.includes("agentic"))
      .map((tier) => tier.modelId);

    expect(
      results.every((item) => validModels.includes(item.modelId))
    ).toBe(true);
  });

  it("sorts recommendations from lowest to highest cost", () => {
    const workload = {
      ...createWorkload(),
      provider: "openai",
      model: "gpt-6.3-astra",
      taskType: "chat" as const,
    };

    const results = recommendModels(
      workload,
      pricingCatalog,
      modelTiers
    );

    for (let i = 1; i < results.length; i++) {
      expect(results[i].monthlyCost).toBeGreaterThanOrEqual(
        results[i - 1].monthlyCost
      );
    }
  });
});
