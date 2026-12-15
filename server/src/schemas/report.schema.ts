
import { z } from "zod";

const workloadSchema = z
  .object({
    id: z.string().max(100).optional(),
    name: z.string().trim().min(1).max(100),
    provider: z.string().min(1).max(50),
    model: z.string().min(1).max(150),

    requestsPerMonth: z.number().int().positive().max(1_000_000_000),
    inputTokens: z.number().int().nonnegative().max(10_000_000),
    outputTokens: z.number().int().nonnegative().max(10_000_000),

    taskType: z.enum([
      "chat",
      "classification",
      "summarization",
      "code_generation",
      "rag",
      "agentic",
    ]),

    qualityRequirement: z.enum([
      "frontier",
      "good_enough",
      "cheapest",
    ]),

    cachedInputPercentage: z.number().min(0).max(100),
    batchEligiblePercentage: z.number().min(0).max(100),
  })
  .strict()
  .refine(
    (workload) =>
      workload.inputTokens > 0 || workload.outputTokens > 0,
    {
      message: "Input and output tokens cannot both be zero.",
    }
  );

const recommendationSchema = z
  .object({
    provider: z.string().min(1).max(50),
    modelId: z.string().min(1).max(150),
    monthlyCost: z.number().nonnegative(),
    monthlySavings: z.number(),
    savingsPercentage: z.number(),
    qualityTier: z.string().min(1).max(50),
    rationale: z.string().max(1000),
  })
  .strict();

const breakdownSchema = z
  .object({
    workloadId: z.string().max(100),
    workloadName: z.string().max(100),
    provider: z.string().max(50),
    model: z.string().max(150),

    totalInputTokens: z.number().nonnegative().optional(),
    totalOutputTokens: z.number().nonnegative().optional(),

    standardInputCost: z.number().nonnegative().optional(),
    cachedInputCost: z.number().nonnegative().optional(),
    cacheSavings: z.number().nonnegative().optional(),
    outputCost: z.number().nonnegative().optional(),
    costBeforeBatch: z.number().nonnegative().optional(),
    batchSavings: z.number().nonnegative().optional(),

    monthlyCost: z.number().nonnegative(),
  })
  .strict();

const resultsSchema = z
  .object({
    currentMonthlyCost: z.number().nonnegative(),
    optimizedMonthlyCost: z.number().nonnegative(),
    meterlineMonthlyCost: z.number().nonnegative(),

    recommendations: z
      .array(recommendationSchema)
      .max(20),

    breakdown: z
      .array(breakdownSchema)
      .max(20),
  })
  .strict();

export const createReportSchema = z
  .object({
    workloads: z.array(workloadSchema).min(1).max(20),
    results: resultsSchema,
  })
  .strict();

export const publicReportIdSchema = z.string().uuid();

export type CreateReportInput = z.infer<
  typeof createReportSchema
>;
