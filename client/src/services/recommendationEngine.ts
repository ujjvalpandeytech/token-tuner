
import type { Workload } from "../types/workload";
import type { ModelPricing } from "../data/pricingCatalog";
import { calculateWorkloadCost } from "./costEngine";

export interface ModelTier {
  provider: string;
  modelId: string;
  supportedTasks: string[];
  qualityTier: "frontier" | "good_enough" | "basic";
  rationale: string;
  sourceUrl: string;
}

export interface ModelRecommendation {
  provider: string;
  modelId: string;
  monthlyCost: number;
  monthlySavings: number;
  savingsPercentage: number;
  qualityTier: string;
  rationale: string;
}

export function recommendModels(
  workload: Workload,
  pricingCatalog: ModelPricing[],
  modelTiers: ModelTier[],
  limit = 3
): ModelRecommendation[] {
  const currentCost = calculateWorkloadCost(
    workload,
    pricingCatalog
  ).monthlyCost;

  const qualityRank: Record<
  "basic" | "good_enough" | "frontier" | "cheapest",
  number
> = {
  cheapest: 1,
  basic: 1,
  good_enough: 2,
  frontier: 3,
};

  const requiredRank = qualityRank[workload.qualityRequirement];

  const recommendations = pricingCatalog
    .filter((pricing) => {
      const tier = modelTiers.find(
        (item) =>
          item.provider === pricing.provider &&
          item.modelId === pricing.modelId
      );

      if (!tier) return false;

      if (qualityRank[tier.qualityTier] < requiredRank) {
        return false;
      }

      if (!tier.supportedTasks.includes(workload.taskType)) {
        return false;
      }

      // Do not recommend the current model as an alternative.
      return !(
        pricing.provider === workload.provider &&
        pricing.modelId === workload.model
      );
    })
    .map((pricing) => {
      const alternativeWorkload: Workload = {
        ...workload,
        provider: pricing.provider,
        model: pricing.modelId,
      };

      const cost = calculateWorkloadCost(
        alternativeWorkload,
        pricingCatalog
      ).monthlyCost;

      const tier = modelTiers.find(
        (item) =>
          item.provider === pricing.provider &&
          item.modelId === pricing.modelId
      )!;

      return {
        provider: pricing.provider,
        modelId: pricing.modelId,
        monthlyCost: cost,
        monthlySavings: currentCost - cost,
        savingsPercentage:
          currentCost > 0
            ? ((currentCost - cost) / currentCost) * 100
            : 0,
        qualityTier: tier.qualityTier,
        rationale: tier.rationale,
      };
    })
    .filter((item) => item.monthlySavings > 0)
    .sort((a, b) => a.monthlyCost - b.monthlyCost);

  return recommendations.slice(0, limit);
}
