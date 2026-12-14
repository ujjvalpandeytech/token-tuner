
import type { ModelTier } from "../services/recommendationEngine";

export const modelTiers: ModelTier[] = [
  // OpenAI
  {
    provider: "openai",
    modelId: "gpt-6.3-astra",
    supportedTasks: [
      "chat", "classification", "summarization",
      "code_generation", "rag", "agentic",
    ],
    qualityTier: "frontier",
    rationale: "Flagship option for complex and demanding workloads.",
    sourceUrl: "https://developers.openai.com/api/docs/",
  },
  {
    provider: "openai",
    modelId: "gpt-6.2-sol",
    supportedTasks: [
      "chat", "classification", "summarization",
      "code_generation", "rag",
    ],
    qualityTier: "good_enough",
    rationale: "Mid-tier option for general-purpose workloads.",
    sourceUrl: "https://developers.openai.com/api/docs/",
  },
  {
    provider: "openai",
    modelId: "gpt-6-luna",
    supportedTasks: [
      "classification", "summarization", "chat",
    ],
    qualityTier: "basic",
    rationale: "Lower-cost candidate for simpler tasks; validate quality before production routing.",
    sourceUrl: "https://developers.openai.com/api/docs/",
  },

  // Anthropic
  {
    provider: "anthropic",
    modelId: "claude-fable-5-2",
    supportedTasks: [
      "chat", "classification", "summarization",
      "code_generation", "rag", "agentic",
    ],
    qualityTier: "frontier",
    rationale: "Flagship candidate for complex language and reasoning workloads.",
    sourceUrl: "https://platform.claude.com/docs/",
  },
  {
    provider: "anthropic",
    modelId: "claude-opus-5-5",
    supportedTasks: [
      "chat", "classification", "summarization",
      "code_generation", "rag", "agentic",
    ],
    qualityTier: "good_enough",
    rationale: "Mid-tier candidate; validate task-specific quality before routing.",
    sourceUrl: "https://platform.claude.com/docs/",
  },
  {
    provider: "anthropic",
    modelId: "claude-haiku-5-5",
    supportedTasks: [
      "classification", "summarization", "chat",
    ],
    qualityTier: "basic",
    rationale: "Smaller candidate for simpler, high-volume workloads.",
    sourceUrl: "https://platform.claude.com/docs/",
  },

  // Google Gemini
  {
    provider: "google",
    modelId: "gemini-4-carbon",
    supportedTasks: [
      "chat", "classification", "summarization",
      "code_generation", "rag", "agentic",
    ],
    qualityTier: "frontier",
    rationale: "Flagship candidate; benchmark against the workload before routing.",
    sourceUrl: "https://ai.google.dev/gemini-api/docs",
  },
  {
    provider: "google",
    modelId: "gemini-4-neon",
    supportedTasks: [
      "chat", "classification", "summarization",
      "code_generation", "rag",
    ],
    qualityTier: "good_enough",
    rationale: "Mid-tier candidate for general-purpose workloads.",
    sourceUrl: "https://ai.google.dev/gemini-api/docs",
  },
  {
    provider: "google",
    modelId: "gemini-4-hydrogen",
    supportedTasks: [
      "classification", "summarization", "chat",
    ],
    qualityTier: "basic",
    rationale: "Smaller candidate for simpler tasks.",
    sourceUrl: "https://ai.google.dev/gemini-api/docs",
  },

  // Mistral
  {
    provider: "mistral",
    modelId: "mistral-large-4",
    supportedTasks: [
      "chat", "classification", "summarization",
      "code_generation", "rag", "agentic",
    ],
    qualityTier: "frontier",
    rationale: "Large-model candidate for demanding workloads.",
    sourceUrl: "https://docs.mistral.ai/",
  },
  {
    provider: "mistral",
    modelId: "mistral-small-4",
    supportedTasks: [
      "chat", "classification", "summarization",
      "code_generation", "rag",
    ],
    qualityTier: "good_enough",
    rationale: "Smaller candidate for cost-sensitive general workloads.",
    sourceUrl: "https://docs.mistral.ai/",
  },
  {
    provider: "mistral",
    modelId: "ministral-3b-2512",
    supportedTasks: [
      "classification", "summarization", "chat",
    ],
    qualityTier: "basic",
    rationale: "Small-model candidate for simpler tasks.",
    sourceUrl: "https://docs.mistral.ai/",
  },

  // DeepSeek
  {
    provider: "deepseek",
    modelId: "deepseek-v4-pro",
    supportedTasks: [
      "chat", "classification", "summarization",
      "code_generation", "rag", "agentic",
    ],
    qualityTier: "frontier",
    rationale: "Pro model candidate for demanding workloads.",
    sourceUrl: "https://api-docs.deepseek.com/",
  },
  {
    provider: "deepseek",
    modelId: "deepseek-flash",
    supportedTasks: [
      "chat", "classification", "summarization",
      "code_generation", "rag",
    ],
    qualityTier: "good_enough",
    rationale: "Lower-cost candidate for general workloads.",
    sourceUrl: "https://api-docs.deepseek.com/",
  },

  // Groq — hosted open-weight models
  {
    provider: "groq",
    modelId: "openai/gpt-oss-120b",
    supportedTasks: [
      "chat", "classification", "summarization",
      "code_generation", "rag", "agentic",
    ],
    qualityTier: "good_enough",
    rationale: "Large open-weight model candidate hosted by Groq.",
    sourceUrl: "https://console.groq.com/docs/models",
  },
  {
    provider: "groq",
    modelId: "openai/gpt-oss-20b",
    supportedTasks: [
      "chat", "classification", "summarization",
      "code_generation", "rag",
    ],
    qualityTier: "basic",
    rationale: "Smaller open-weight model candidate for simpler workloads.",
    sourceUrl: "https://console.groq.com/docs/models",
  },
];
