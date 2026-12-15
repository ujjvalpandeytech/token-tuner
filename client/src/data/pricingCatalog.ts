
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
  // OpenAI — standard prices per million tokens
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

  // Anthropic — standard prices per million tokens
  {
    provider: "anthropic",
    modelId: "claude-fable-5-2",
    inputPerMillion: 8,
    outputPerMillion: 40,
    cachedInputPerMillion: 0.2,
    currency: "USD",
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-15",
  },
  {
    provider: "anthropic",
    modelId: "claude-sonnet-5-5",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.1,
    currency: "USD",
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-15",
  },
  {
    provider: "anthropic",
    modelId: "claude-haiku-5-5",
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    cachedInputPerMillion: 0.01,
    currency: "USD",
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-15",
  },

  // Google Gemini — standard paid-tier prices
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

  // Mistral — standard prices per million tokens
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
    sourceUrl: "https://docs.mistral.ai/inference/pricing",
    checkedAt: "2026-12-15",
  },

  // DeepSeek — peak rates; off-peak prices are 50% lower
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

  // Groq — hosted open-weight GPT-OSS models
  {
    provider: "groq",
    modelId: "openai/gpt-oss-120b",
    inputPerMillion: 0.33,
    outputPerMillion: 0.71,
    cachedInputPerMillion: 0.17,
    currency: "USD",
    sourceUrl: "https://console.groq.com/docs/model/openai/gpt-oss-120b",
    checkedAt: "2026-12-15",
  },
  {
    provider: "groq",
    modelId: "openai/gpt-oss-20b",
    inputPerMillion: 0.17,
    outputPerMillion: 0.36,
    cachedInputPerMillion: 0.09,
    currency: "USD",
    sourceUrl: "https://console.groq.com/docs/model/openai/gpt-oss-20b",
    checkedAt: "2026-12-15",
  },
];
