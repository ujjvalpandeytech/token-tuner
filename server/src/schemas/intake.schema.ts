
import { z } from "zod";

const nullableNumber = z.number().finite().nonnegative().nullable();
const percentage = z.number()
  .finite()
  .min(0)
  .max(100)
  .nullable();

export const extractedWorkloadSchema = z.object({
  name: z.string().min(1).max(100),
  provider: z.enum([
    "openai",
    "anthropic",
    "google",
    "mistral",
    "deepseek",
    "groq",
  ]).nullable(),
  model: z.string().nullable(),
  requestsPerMonth: nullableNumber,
  inputTokens: nullableNumber,
  outputTokens: nullableNumber,
  taskType: z.enum([
    "chat",
    "classification",
    "summarization",
    "code_generation",
    "rag",
    "agentic",
  ]).nullable(),
  qualityRequirement: z.enum([
    "frontier",
    "good_enough",
    "cheapest",
  ]).nullable(),
  cachedInputPercentage: nullableNumber,
  batchEligiblePercentage: nullableNumber,
  inferredFields: z.array(z.enum([
    "name",
    "provider",
    "model",
    "requestsPerMonth",
    "inputTokens",
    "outputTokens",
    "taskType",
    "qualityRequirement",
    "cachedInputPercentage",
    "batchEligiblePercentage",
  ])),
});

export const intakeResponseSchema = z.object({
  workloads: z.array(extractedWorkloadSchema).min(1).max(10),
});

export type IntakeResponse = z.infer<typeof intakeResponseSchema>;
