
export interface ModelOption {
  id: string;
  name: string;
  tier: "flagship" | "mid-tier" | "smallest";
}

export interface Provider {
  id: string;
  name: string;
  models: ModelOption[];
}

export const providers: Provider[] = [
  {
    id: "openai",
    name: "OpenAI",
    models: [
      { id: "gpt-6.3-astra", name: "GPT-6.3 Astra", tier: "flagship" },
      { id: "gpt-6.2-sol", name: "GPT-6.2 Sol", tier: "mid-tier" },
      { id: "gpt-6-luna", name: "GPT-6 Luna", tier: "smallest" },
    ],
  },
  {
    id: "anthropic",
    name: "Anthropic",
    models: [
      { id: "claude-fable-5-2", name: "Claude Fable 5.2", tier: "flagship" },
      { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", tier: "mid-tier" },
      { id: "claude-haiku-5-5", name: "Claude Haiku 5.5", tier: "smallest" },
    ],
  },
  {
    id: "google",
    name: "Google Gemini",
    models: [
      { id: "gemini-4-carbon", name: "Gemini 4 Carbon", tier: "flagship" },
      { id: "gemini-4-neon", name: "Gemini 4 Neon", tier: "mid-tier" },
      { id: "gemini-4-hydrogen", name: "Gemini 4 Hydrogen", tier: "smallest" },
    ],
  },
  {
    id: "mistral",
    name: "Mistral",
    models: [
      { id: "mistral-large-4", name: "Mistral Large 4", tier: "flagship" },
      { id: "mistral-small-4", name: "Mistral Small 4", tier: "mid-tier" },
      { id: "ministral-3b-2512", name: "Ministral 3 (3B)", tier: "smallest" },
    ],
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    models: [
      { id: "deepseek-v4-pro", name: "DeepSeek V4 Pro", tier: "flagship" },
      { id: "deepseek-flash", name: "DeepSeek V4.1 Flash", tier: "mid-tier" },
    ],
  },
  {
    id: "groq",
    name: "Groq (Open-weight)",
    models: [
      { id: "openai/gpt-oss-120b", name: "GPT-OSS 120B", tier: "flagship" },
      { id: "openai/gpt-oss-20b", name: "GPT-OSS 20B", tier: "mid-tier" },
    ],
  },
];
