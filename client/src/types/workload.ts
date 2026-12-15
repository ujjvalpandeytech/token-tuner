
export type TaskType =
  | "chat"
  | "classification"
  | "summarization"
  | "code_generation"
  | "rag"
  | "agentic";

export type QualityRequirement =
  | "frontier"
  | "good_enough"
  | "cheapest";

export interface Workload {
  id: string;
  name: string;
  provider: string;
  model: string;
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  taskType: TaskType;
  qualityRequirement: QualityRequirement;
  cachedInputPercentage: number;
  batchEligiblePercentage: number;

  // Routing: percentage of requests sent to the selected cheaper model.
  routingPercentage: number;
  routingProvider: string;
  routingModel: string;
}

export const createWorkload = (): Workload => ({
  id: crypto.randomUUID(),
  name: "",
  provider: "",
  model: "",
  requestsPerMonth: 10000,
  inputTokens: 2000,
  outputTokens: 500,
  taskType: "chat",
  qualityRequirement: "good_enough",
  cachedInputPercentage: 0,
  batchEligiblePercentage: 0,
  routingPercentage: 0,
  routingProvider: "",
  routingModel: "",
});
