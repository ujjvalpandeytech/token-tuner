
import { z } from "zod";

export const createLeadSchema = z
  .object({
    email: z.string().trim().email().max(254),
    publicReportId: z.string().uuid().optional(),
  })
  .strict();

export type CreateLeadInput = z.infer<typeof createLeadSchema>;
