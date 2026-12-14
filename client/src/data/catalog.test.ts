
import { describe, expect, it } from "vitest";
import { providers } from "./modelCatalog";
import { pricingCatalog } from "./pricingCatalog";

describe("Model and pricing catalog", () => {
  it("has pricing for every selectable model", () => {
    const missing: string[] = [];

    for (const provider of providers) {
      for (const model of provider.models) {
        const exists = pricingCatalog.some(
          (price) =>
            price.provider === provider.id &&
            price.modelId === model.id
        );

        if (!exists) {
          missing.push(`${provider.id}/${model.id}`);
        }
      }
    }

    expect(missing).toEqual([]);
  });

  it("has no duplicate provider/model pricing entries", () => {
    const keys = pricingCatalog.map(
      (item) => `${item.provider}/${item.modelId}`
    );

    expect(new Set(keys).size).toBe(keys.length);
  });

  it("has valid non-negative token prices", () => {
    for (const item of pricingCatalog) {
      expect(item.inputPerMillion).toBeGreaterThanOrEqual(0);
      expect(item.outputPerMillion).toBeGreaterThanOrEqual(0);
    }
  });
});
