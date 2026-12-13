
import type { ModelTier } from "../services/recommendationEngine";

const allTasks = [
  "chat",
  "classification",
  "summarization",
  "code_generation",
  "rag",
  "agentic",
];

export const modelTiers: ModelTier[] = [
  {
    provider: "openai",
    modelId: "gpt-6.3-astra",
    supportedTasks: allTasks,
    qualityTier: "frontier",
    rationale: "Flagship model for demanding workloads.",
    sourceUrl: "https://openai.com/index/",
  },
  {
    provider: "openai",
    modelId: "gpt-6.2-sol",
    supportedTasks: allTasks,
    qualityTier: "good_enough",
    rationale: "Mid-tier option for general workloads.",
    sourceUrl: "https://openai.com/index/",
  },
  {
    provider: "openai",
    modelId: "gpt-6-luna",
    supportedTasks: [
      "classification",
      "summarization",
      "chat",
    ],
    qualityTier: "basic",
    rationale: "Smaller model for simpler tasks.",
    sourceUrl: "https://openai.com/index/",
  },
  {
    provider: "anthropic",
    modelId: "claude-fable-5-2",
    supportedTasks: allTasks,
    qualityTier: "frontier",
    rationale: "Flagship reasoning and complex-task option.",
    sourceUrl: "https://www.anthropic.com/news",
  },
  {
    provider: "anthropic",
    modelId: "claude-sonnet-5-5",
    supportedTasks: allTasks,
    qualityTier: "good_enough",
    rationale: "Balanced quality and performance.",
    sourceUrl: "https://www.anthropic.com/news",
  },
  {
    provider: "anthropic",
    modelId: "claude-haiku-5-5",
    supportedTasks: [
      "classification",
      "summarization",
      "chat",
    ],
    qualityTier: "basic",
    rationale: "Smaller model for simpler tasks.",
    sourceUrl: "https://www.anthropic.com/news",
  },
  {
    provider: "mistral",
    modelId: "mistral-large-4",
    supportedTasks: allTasks,
    qualityTier: "frontier",
    rationale: "Large model for demanding workloads.",
    sourceUrl: "https://docs.mistral.ai/",
  },
  {
    provider: "mistral",
    modelId: "mistral-small-4",
    supportedTasks: allTasks,
    qualityTier: "good_enough",
    rationale: "Smaller alternative for cost-sensitive tasks.",
    sourceUrl: "https://docs.mistral.ai/",
  },
  {
    provider: "deepseek",
    modelId: "deepseek-v4-pro",
    supportedTasks: allTasks,
    qualityTier: "frontier",
    rationale: "Pro model for demanding workloads.",
    sourceUrl: "https://api-docs.deepseek.com/",
  },
  {
    provider: "deepseek",
    modelId: "deepseek-flash",
    supportedTasks: allTasks,
    qualityTier: "good_enough",
    rationale: "Lower-cost model option.",
    sourceUrl: "https://api-docs.deepseek.com/",
  },
];
