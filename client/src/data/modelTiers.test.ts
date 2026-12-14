
import { describe, expect, it } from "vitest";
import { providers } from "./modelCatalog";
import { modelTiers } from "./modelTiers";

describe("Model recommendation tiers", () => {
  it("has a tier entry for every selectable model", () => {
    const missing = providers.flatMap((provider) =>
      provider.models
        .filter(
          (model) =>
            !modelTiers.some(
              (tier) =>
                tier.provider === provider.id &&
                tier.modelId === model.id
            )
        )
        .map((model) => `${provider.id}/${model.id}`)
    );

    expect(missing).toEqual([]);
  });

  it("has no duplicate provider/model tier entries", () => {
    const keys = modelTiers.map(
      (tier) => `${tier.provider}/${tier.modelId}`
    );

    expect(new Set(keys).size).toBe(keys.length);
  });

  it("has at least one supported task per model", () => {
    for (const tier of modelTiers) {
      expect(tier.supportedTasks.length).toBeGreaterThan(0);
    }
  });
});
