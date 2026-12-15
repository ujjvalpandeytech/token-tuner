
export interface ModelPricing {
  provider: string;
  modelId: string;
  inputPerMillion: number;
  outputPerMillion: number;
  cachedInputPerMillion?: number;
  batchDiscountPercent?: number;
  currency: "USD";
  sourceUrl: string;
  checkedAt: string;
}

export const pricingCatalog: ModelPricing[] = [
  // OpenAI — standard pricing, USD per million tokens
  {
    provider: "openai",
    modelId: "gpt-6.3-astra",
    inputPerMillion: 8,
    outputPerMillion: 40,
    cachedInputPerMillion: 0.4,
    currency: "USD",
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    checkedAt: "2026-12-15",
  },
  {
    provider: "openai",
    modelId: "gpt-6.2-sol",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.1,
    currency: "USD",
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    checkedAt: "2026-12-15",
  },
  {
    provider: "openai",
    modelId: "gpt-6-luna",
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    cachedInputPerMillion: 0.01,
    currency: "USD",
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    checkedAt: "2026-12-15",
  },

  // Anthropic — standard pricing
  {
    provider: "anthropic",
    modelId: "claude-fable-5-2",
    inputPerMillion: 8,
    outputPerMillion: 40,
    cachedInputPerMillion: 0.2,
    currency: "USD",
    sourceUrl: "https://claude.com/platform/api",
    checkedAt: "2026-12-15",
  },
  {
    provider: "anthropic",
    modelId: "claude-opus-5-5",
    inputPerMillion: 4,
    outputPerMillion: 20,
    cachedInputPerMillion: 0.2,
    currency: "USD",
    sourceUrl: "https://claude.com/platform/api",
    checkedAt: "2026-12-15",
  },
  {
    provider: "anthropic",
    modelId: "claude-sonnet-5-5",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.1,
    currency: "USD",
    sourceUrl: "https://claude.com/platform/api",
    checkedAt: "2026-12-15",
  },
  {
    provider: "anthropic",
    modelId: "claude-haiku-5-5",
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    cachedInputPerMillion: 0.01,
    currency: "USD",
    sourceUrl: "https://claude.com/platform/api",
    checkedAt: "2026-12-15",
  },

  // Mistral — standard pricing
  {
    provider: "mistral",
    modelId: "mistral-large-4",
    inputPerMillion: 0.7,
    outputPerMillion: 2.1,
    cachedInputPerMillion: 0.07,
    currency: "USD",
    sourceUrl: "https://docs.mistral.ai/inference/pricing",
    checkedAt: "2026-12-15",
  },
  {
    provider: "mistral",
    modelId: "mistral-small-4",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    cachedInputPerMillion: 0.015,
    currency: "USD",
    sourceUrl: "https://docs.mistral.ai/inference/pricing",
    checkedAt: "2026-12-15",
  },
  {
    provider: "mistral",
    modelId: "ministral-3b-2512",
    inputPerMillion: 0.1,
    outputPerMillion: 0.1,
    cachedInputPerMillion: 0.01,
    currency: "USD",
    sourceUrl: "https://docs.mistral.ai/models/ministral-3-3b-25-12",
    checkedAt: "2026-12-15",
  },

  // DeepSeek — peak rates, USD per million tokens.
  // Off-peak rates are lower. This catalog uses peak rates
  // as a conservative estimate because request timing is not modeled.
  {
    provider: "deepseek",
    modelId: "deepseek-v4-pro",
    inputPerMillion: 1.32,
    outputPerMillion: 3.96,
    cachedInputPerMillion: 0.044,
    currency: "USD",
    sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
    checkedAt: "2026-12-15",
  },
  {
    provider: "deepseek",
    modelId: "deepseek-flash",
    inputPerMillion: 0.3,
    outputPerMillion: 1.2,
    cachedInputPerMillion: 0.006,
    currency: "USD",
    sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
    checkedAt: "2026-12-15",
  },

  // Google Gemini — standard paid-tier prices per million tokens
  {
    provider: "google",
    modelId: "gemini-4-carbon",
    inputPerMillion: 4,
    outputPerMillion: 20,
    cachedInputPerMillion: 0.2,
    currency: "USD",
    sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    checkedAt: "2026-12-15",
  },
  {
    provider: "google",
    modelId: "gemini-4-neon",
    inputPerMillion: 3,
    outputPerMillion: 15,
    cachedInputPerMillion: 0.15,
    currency: "USD",
    sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    checkedAt: "2026-12-15",
  },
  {
    provider: "google",
    modelId: "gemini-4-hydrogen",
    inputPerMillion: 1.5,
    outputPerMillion: 7.5,
    cachedInputPerMillion: 0.075,
    currency: "USD",
    sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    checkedAt: "2026-12-15",
  },

  // Groq — GPT-OSS standard prices per million tokens
  {
    provider: "groq",
    modelId: "openai/gpt-oss-120b",
    inputPerMillion: 0.33,
    outputPerMillion: 0.71,
    currency: "USD",
    sourceUrl: "https://console.groq.com/docs/model/openai/gpt-oss-120b",
    checkedAt: "2026-12-15",
  },
  {
    provider: "groq",
    modelId: "openai/gpt-oss-20b",
    inputPerMillion: 0.17,
    outputPerMillion: 0.36,
    currency: "USD",
    sourceUrl: "https://console.groq.com/docs/model/openai/gpt-oss-20b",
    checkedAt: "2026-12-15",
  },
];
