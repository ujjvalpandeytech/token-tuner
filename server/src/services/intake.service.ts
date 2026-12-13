
import Groq from "groq-sdk";
import { intakeResponseSchema } from "../schemas/intake.schema.js";
import { INTAKE_SYSTEM_PROMPT } from "./intakePrompt.js";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
  timeout: 15000,
  maxRetries: 0,
});

export async function extractWorkloads(description: string) {
  const response = await groq.chat.completions.create({
    model: process.env.AI_MODEL || "openai/gpt-oss-20b",
    messages: [
      {
        role: "system",
        content:
          INTAKE_SYSTEM_PROMPT +
          "\nReturn only valid JSON matching this structure: " +
          JSON.stringify({
            workloads: [
              {
                name: "string",
                provider: "string or null",
                model: "string or null",
                requestsPerMonth: "number or null",
                inputTokens: "number or null",
                outputTokens: "number or null",
                taskType: "string or null",
                qualityRequirement: "string or null",
                cachedInputPercentage: "number or null",
                batchEligiblePercentage: "number or null",
                inferredFields: ["field names"],
              },
            ],
          }),
      },
      {
        role: "user",
        content: description,
      },
    ],
    response_format: {
      type: "json_object",
    },
    temperature: 0,
    max_completion_tokens: 3000,
  });

  const content = response.choices[0]?.message?.content;

  if (!content) {
    throw new Error("Empty AI response");
  }

  const parsed = JSON.parse(content);

  return intakeResponseSchema.parse(parsed);
}
