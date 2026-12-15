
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

const QUALITY_RANK: Record<
  "frontier" | "good_enough" | "cheapest" | "basic",
  number
> = {
  cheapest: 1,
  basic: 1,
  good_enough: 2,
  frontier: 3,
};

function getTier(
  provider: string,
  modelId: string,
  modelTiers: ModelTier[]
): ModelTier | undefined {
  return modelTiers.find(
    (tier) =>
      tier.provider === provider &&
      tier.modelId === modelId
  );
}

export function recommendModels(
  workload: Workload,
  pricingCatalog: ModelPricing[],
  modelTiers: ModelTier[],
  limit = 3
): ModelRecommendation[] {
  if (!Number.isInteger(limit) || limit < 0) {
    throw new Error("Recommendation limit must be a non-negative integer.");
  }

  if (limit === 0) return [];

  const currentTierRequirement =
    QUALITY_RANK[workload.qualityRequirement];

  if (currentTierRequirement === undefined) {
    throw new Error("Unsupported workload quality requirement.");
  }

  const currentCost = calculateWorkloadCost(
    workload,
    pricingCatalog
  ).monthlyCost;

  const recommendations: ModelRecommendation[] = [];

  for (const pricing of pricingCatalog) {
    // Never recommend the model already selected.
    if (
      pricing.provider === workload.provider &&
      pricing.modelId === workload.model
    ) {
      continue;
    }

    const tier = getTier(
      pricing.provider,
      pricing.modelId,
      modelTiers
    );

    // Only consider models with a documented tier and task support.
    if (!tier) continue;

    if (!tier.supportedTasks.includes(workload.taskType)) {
      continue;
    }

    if (QUALITY_RANK[tier.qualityTier] < currentTierRequirement) {
      continue;
    }

    const alternativeWorkload: Workload = {
      ...workload,
      provider: pricing.provider,
      model: pricing.modelId,
    };

    const alternativeCost = calculateWorkloadCost(
      alternativeWorkload,
      pricingCatalog
    ).monthlyCost;

    const monthlySavings = currentCost - alternativeCost;

    // Only show alternatives that actually reduce the estimated cost.
    if (monthlySavings <= 0) continue;

    recommendations.push({
      provider: pricing.provider,
      modelId: pricing.modelId,
      monthlyCost: alternativeCost,
      monthlySavings,
      savingsPercentage:
        currentCost > 0
          ? (monthlySavings / currentCost) * 100
          : 0,
      qualityTier: tier.qualityTier,
      rationale: tier.rationale,
    });
  }

  // Lowest estimated monthly cost first.
  recommendations.sort(
    (a, b) => a.monthlyCost - b.monthlyCost
  );

  // Remove duplicate provider/model combinations if present in catalog.
  const uniqueRecommendations = recommendations.filter(
    (recommendation, index, all) =>
      all.findIndex(
        (item) =>
          item.provider === recommendation.provider &&
          item.modelId === recommendation.modelId
      ) === index
  );

  return uniqueRecommendations.slice(0, limit);
}
