
import type { Workload } from "../types/workload";
import type { ModelPricing } from "../data/pricingCatalog";

export interface CostBreakdown {
  workloadId: string;
  workloadName: string;
  provider: string;
  model: string;
  standardInputCost: number;
  cachedInputCost: number;
  outputCost: number;
  batchSavings: number;
  monthlyCost: number;
}

export interface CostSummary {
  totalMonthlyCost: number;
  totalAnnualCost: number;
  breakdown: CostBreakdown[];
}

const PER_MILLION = 1_000_000;

function getPricing(
  provider: string,
  modelId: string,
  catalog: ModelPricing[]
): ModelPricing {
  const pricing = catalog.find(
    (item) =>
      item.provider === provider &&
      item.modelId === modelId
  );

  if (!pricing) {
    throw new Error(
      `Pricing unavailable for ${provider}/${modelId}.`
    );
  }

  if (
    !Number.isFinite(pricing.inputPerMillion) ||
    !Number.isFinite(pricing.outputPerMillion) ||
    pricing.inputPerMillion < 0 ||
    pricing.outputPerMillion < 0
  ) {
    throw new Error(`Invalid pricing for ${modelId}.`);
  }

  return pricing;
}

export function calculateWorkloadCost(
  workload: Workload,
  catalog: ModelPricing[]
): CostBreakdown {
  const pricing = getPricing(
    workload.provider,
    workload.model,
    catalog
  );

  const requests = workload.requestsPerMonth;

  const totalInputTokens =
    requests * workload.inputTokens;

  const totalOutputTokens =
    requests * workload.outputTokens;

  const cachedInputTokens =
    totalInputTokens *
    (workload.cachedInputPercentage / 100);

  const regularInputTokens =
    totalInputTokens - cachedInputTokens;

  const standardInputCost =
    (regularInputTokens / PER_MILLION) *
    pricing.inputPerMillion;

  const cachedInputRate =
    pricing.cachedInputPerMillion ??
    pricing.inputPerMillion;

  const cachedInputCost =
    (cachedInputTokens / PER_MILLION) *
    cachedInputRate;

  const outputCost =
    (totalOutputTokens / PER_MILLION) *
    pricing.outputPerMillion;

  const costBeforeBatch =
    standardInputCost +
    cachedInputCost +
    outputCost;

  const batchDiscount =
    pricing.batchDiscountPercent ?? 0;

  if (batchDiscount < 0 || batchDiscount > 100) {
    throw new Error(
      `Invalid batch discount for ${workload.model}.`
    );
  }

  // Batch discount applies only to the declared
  // batch-eligible share of requests.
  const batchSavings =
    costBeforeBatch *
    (workload.batchEligiblePercentage / 100) *
    (batchDiscount / 100);

  const monthlyCost =
    costBeforeBatch - batchSavings;

  return {
    workloadId: workload.id,
    workloadName: workload.name,
    provider: workload.provider,
    model: workload.model,
    standardInputCost,
    cachedInputCost,
    outputCost,
    batchSavings,
    monthlyCost,
  };
}

export function calculateTotalCost(
  workloads: Workload[],
  catalog: ModelPricing[]
): CostSummary {
  const breakdown = workloads.map((workload) =>
    calculateWorkloadCost(workload, catalog)
  );

  const totalMonthlyCost = breakdown.reduce(
    (total, item) => total + item.monthlyCost,
    0
  );

  return {
    totalMonthlyCost,
    totalAnnualCost: totalMonthlyCost * 12,
    breakdown,
  };
}
