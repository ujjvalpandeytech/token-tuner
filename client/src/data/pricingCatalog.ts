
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
    checkedAt: "2026-12-13",
  },
  {
    provider: "openai",
    modelId: "gpt-6.2-sol",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.1,
    currency: "USD",
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    checkedAt: "2026-12-13",
  },
  {
    provider: "openai",
    modelId: "gpt-6-luna",
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    cachedInputPerMillion: 0.01,
    currency: "USD",
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    checkedAt: "2026-12-13",
  },

  // Anthropic
  {
    provider: "anthropic",
    modelId: "claude-fable-5-2",
    inputPerMillion: 8,
    outputPerMillion: 40,
    cachedInputPerMillion: 0.2,
    currency: "USD",
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-13",
  },
  {
    provider: "anthropic",
    modelId: "claude-opus-5-5",
    inputPerMillion: 4,
    outputPerMillion: 20,
    cachedInputPerMillion: 0.2,
    currency: "USD",
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-13",
  },
  {
    provider: "anthropic",
    modelId: "claude-sonnet-5-5",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.1,
    currency: "USD",
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-13",
  },
  {
    provider: "anthropic",
    modelId: "claude-haiku-5-5",
    inputPerMillion: 0.1,
    outputPerMillion: 0.5,
    cachedInputPerMillion: 0.01,
    currency: "USD",
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-13",
  },

  // Mistral
  {
    provider: "mistral",
    modelId: "mistral-large-4",
    inputPerMillion: 0.7,
    outputPerMillion: 2.1,
    cachedInputPerMillion: 0.07,
    currency: "USD",
    sourceUrl: "https://docs.mistral.ai/inference/pricing",
    checkedAt: "2026-12-13",
  },
  {
    provider: "mistral",
    modelId: "mistral-small-4",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    cachedInputPerMillion: 0.015,
    currency: "USD",
    sourceUrl: "https://docs.mistral.ai/inference/pricing",
    checkedAt: "2026-12-13",
  },

  // DeepSeek — off-peak rates.
  // Peak rates are twice these prices.
  {
    provider: "deepseek",
    modelId: "deepseek-v4-pro",
    inputPerMillion: 0.66,
    outputPerMillion: 1.98,
    cachedInputPerMillion: 0.022,
    currency: "USD",
    sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing",
    checkedAt: "2026-12-13",
  },
  {
    provider: "deepseek",
    modelId: "deepseek-flash",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    cachedInputPerMillion: 0.003,
    currency: "USD",
    sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing",
    checkedAt: "2026-12-13",
  },
];
