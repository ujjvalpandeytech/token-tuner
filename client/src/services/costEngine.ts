
import type { Workload } from "../types/workload";
import type { ModelPricing } from "../data/pricingCatalog";

export interface CostBreakdown {
  workloadId: string;
  workloadName: string;
  provider: string;
  model: string;

  totalInputTokens: number;
  totalOutputTokens: number;

  standardInputCost: number;
  cachedInputCost: number;
  cacheSavings: number;
  outputCost: number;

  costBeforeBatch: number;
  batchSavings: number;
  monthlyCost: number;
}

export interface CostSummary {
  totalMonthlyCost: number;
  totalAnnualCost: number;
  totalCacheSavings: number;
  totalBatchSavings: number;
  breakdown: CostBreakdown[];
}

const PER_MILLION = 1_000_000;

function validateWorkload(workload: Workload): void {
  const nonNegativeFields = [
    ["requestsPerMonth", workload.requestsPerMonth],
    ["inputTokens", workload.inputTokens],
    ["outputTokens", workload.outputTokens],
  ] as const;

  for (const [field, value] of nonNegativeFields) {
    if (!Number.isFinite(value) || value < 0) {
      throw new Error(
        `Invalid ${field} for workload "${workload.name}".`
      );
    }
  }

  const percentageFields = [
    ["cachedInputPercentage", workload.cachedInputPercentage],
    ["batchEligiblePercentage", workload.batchEligiblePercentage],
  ] as const;

  for (const [field, value] of percentageFields) {
    if (!Number.isFinite(value) || value < 0 || value > 100) {
      throw new Error(`${field} must be between 0 and 100.`);
    }
  }

  if (
    workload.requestsPerMonth === 0 ||
    (workload.inputTokens === 0 && workload.outputTokens === 0)
  ) {
    throw new Error(
      `Workload "${workload.name}" must have requests and tokens.`
    );
  }

  if (!workload.provider || !workload.model) {
    throw new Error("Workload provider and model are required.");
  }
}

function getPricing(
  provider: string,
  modelId: string,
  catalog: ModelPricing[]
): ModelPricing {
  const pricing = catalog.find(
    (item) => item.provider === provider && item.modelId === modelId
  );

  if (!pricing) {
    throw new Error(`Pricing unavailable for ${provider}/${modelId}.`);
  }

  const prices = [
    pricing.inputPerMillion,
    pricing.outputPerMillion,
  ];

  if (prices.some((price) => !Number.isFinite(price) || price < 0)) {
    throw new Error(`Invalid pricing for ${modelId}.`);
  }

  if (
    pricing.cachedInputPerMillion !== undefined &&
    (
      !Number.isFinite(pricing.cachedInputPerMillion) ||
      pricing.cachedInputPerMillion < 0
    )
  ) {
    throw new Error(`Invalid cached-input pricing for ${modelId}.`);
  }

  const batchDiscount = pricing.batchDiscountPercent ?? 0;

  if (
    !Number.isFinite(batchDiscount) ||
    batchDiscount < 0 ||
    batchDiscount > 100
  ) {
    throw new Error(`Invalid batch discount for ${modelId}.`);
  }

  return pricing;
}

export function calculateWorkloadCost(
  workload: Workload,
  catalog: ModelPricing[]
): CostBreakdown {
  validateWorkload(workload);

  const pricing = getPricing(
    workload.provider,
    workload.model,
    catalog
  );

  const totalInputTokens =
    workload.requestsPerMonth * workload.inputTokens;

  const totalOutputTokens =
    workload.requestsPerMonth * workload.outputTokens;

  if (
    !Number.isFinite(totalInputTokens) ||
    !Number.isFinite(totalOutputTokens)
  ) {
    throw new Error("Token volume exceeds supported calculation limits.");
  }

  // Step 1: Split input tokens into regular and cached traffic.
  const cachedInputTokens =
    totalInputTokens * (workload.cachedInputPercentage / 100);

  const regularInputTokens = totalInputTokens - cachedInputTokens;

  // Step 2: Calculate standard and cached input costs.
  const standardInputCost =
    (regularInputTokens / PER_MILLION) * pricing.inputPerMillion;

  const cachedInputRate =
    pricing.cachedInputPerMillion ?? pricing.inputPerMillion;

  const cachedInputCost =
    (cachedInputTokens / PER_MILLION) * cachedInputRate;

  // Step 3: Calculate output cost.
  const outputCost =
    (totalOutputTokens / PER_MILLION) * pricing.outputPerMillion;

  // Cache savings are calculated against the normal input rate.
  const cacheSavings =
    (cachedInputTokens / PER_MILLION) *
    (pricing.inputPerMillion - cachedInputRate);

  // This is the cost after caching, but before batch discounts.
  const costBeforeBatch =
    standardInputCost + cachedInputCost + outputCost;

  // Step 4: Apply batch discount only to eligible standard input
  // and output costs. Cached input is deliberately excluded so
  // two discounts are not stacked on the same cached tokens.
  const batchEligibleShare =
    workload.batchEligiblePercentage / 100;

  const batchDiscount =
    (pricing.batchDiscountPercent ?? 0) / 100;

  const batchEligibleCost =
    (standardInputCost + outputCost) * batchEligibleShare;

  const batchSavings = batchEligibleCost * batchDiscount;

  // Step 5: Final monthly cost.
  const monthlyCost = costBeforeBatch - batchSavings;

  const values = [
    standardInputCost,
    cachedInputCost,
    cacheSavings,
    outputCost,
    costBeforeBatch,
    batchEligibleCost,
    batchSavings,
    monthlyCost,
  ];

  if (values.some((value) => !Number.isFinite(value) || value < 0)) {
    throw new Error("Cost calculation produced an invalid result.");
  }

  return {
    workloadId: workload.id,
    workloadName: workload.name,
    provider: workload.provider,
    model: workload.model,

    totalInputTokens,
    totalOutputTokens,

    standardInputCost,
    cachedInputCost,
    cacheSavings,
    outputCost,

    costBeforeBatch,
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

  const totalCacheSavings = breakdown.reduce(
    (total, item) => total + item.cacheSavings,
    0
  );

  const totalBatchSavings = breakdown.reduce(
    (total, item) => total + item.batchSavings,
    0
  );

  if (
    !Number.isFinite(totalMonthlyCost) ||
    !Number.isFinite(totalCacheSavings) ||
    !Number.isFinite(totalBatchSavings)
  ) {
    throw new Error("Total cost calculation exceeded supported limits.");
  }

  return {
    totalMonthlyCost,
    totalAnnualCost: totalMonthlyCost * 12,
    totalCacheSavings,
    totalBatchSavings,
    breakdown,
  };
}
