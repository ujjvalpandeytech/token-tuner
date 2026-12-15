
import type { Workload } from "../types/workload";
import type { ModelPricing } from "../data/pricingCatalog";
import { calculateWorkloadCost } from "./costEngine";

export interface RoutingResult {
  originalMonthlyCost: number;
  routedMonthlyCost: number;
  monthlySavings: number;
  savingsPercentage: number;
  routingPercentage: number;
  primaryModel: string;
  routingModel: string;
  rationale: string;
}

export function calculateRoutingSavings(
  workload: Workload,
  catalog: ModelPricing[]
): RoutingResult {
  const percentage = workload.routingPercentage;

  if (
    !Number.isFinite(percentage) ||
    percentage < 0 ||
    percentage > 100
  ) {
    throw new Error("Routing percentage must be between 0 and 100.");
  }

  const original = calculateWorkloadCost(workload, catalog).monthlyCost;

  if (percentage === 0) {
    return {
      originalMonthlyCost: original,
      routedMonthlyCost: original,
      monthlySavings: 0,
      savingsPercentage: 0,
      routingPercentage: 0,
      primaryModel: `${workload.provider}/${workload.model}`,
      routingModel: "Not configured",
      rationale: "No requests are routed to another model.",
    };
  }

  if (!workload.routingProvider || !workload.routingModel) {
    throw new Error("Select a routing provider and model.");
  }

  if (
    workload.routingProvider === workload.provider &&
    workload.routingModel === workload.model
  ) {
    throw new Error("Routing model must differ from the primary model.");
  }

  // Calculate only the portion that will be routed.
  const routedWorkload: Workload = {
    ...workload,
    requestsPerMonth:
      workload.requestsPerMonth * (percentage / 100),
    routingPercentage: 0,
    routingProvider: "",
    routingModel: "",
  };

  routedWorkload.provider = workload.routingProvider;
  routedWorkload.model = workload.routingModel;

  // Calculate the remaining requests on the original model.
  const remainingWorkload: Workload = {
    ...workload,
    requestsPerMonth:
      workload.requestsPerMonth * (1 - percentage / 100),
    routingPercentage: 0,
    routingProvider: "",
    routingModel: "",
  };

  const routedCost = calculateWorkloadCost(
    routedWorkload,
    catalog
  ).monthlyCost;

  const remainingCost = calculateWorkloadCost(
    remainingWorkload,
    catalog
  ).monthlyCost;

  const combinedCost = routedCost + remainingCost;
  const monthlySavings = original - combinedCost;

  return {
    originalMonthlyCost: original,
    routedMonthlyCost: combinedCost,
    monthlySavings,
    savingsPercentage:
      original > 0 ? (monthlySavings / original) * 100 : 0,
    routingPercentage: percentage,
    primaryModel: `${workload.provider}/${workload.model}`,
    routingModel: `${workload.routingProvider}/${workload.routingModel}`,
    rationale:
      `${percentage}% of requests are routed to ${workload.routingModel}; ` +
      `${100 - percentage}% remain on ${workload.model}. ` +
      "This is an estimated blended cost, not a live traffic-routing implementation.",
  };
}
