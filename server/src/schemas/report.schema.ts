
import { z } from "zod";

export const createReportSchema = z.object({
  workloads: z.array(z.record(z.string(), z.unknown()))
    .min(1)
    .max(20),

  results: z.record(z.string(), z.unknown()),
});

export const publicReportIdSchema = z.string().uuid();

export type CreateReportInput = z.infer<
  typeof createReportSchema
>;
