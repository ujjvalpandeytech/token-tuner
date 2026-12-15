import { useEffect, useState } from "react";
import AIIntake from "../components/AIIntake";
import { saveReport } from "../services/reportService";
import { ArrowLeft, ArrowRight, Plus, Trash2, Cpu, Save } from "lucide-react";
import { createWorkload, type Workload } from "../types/workload";
import { providers } from "../data/modelCatalog";
import ResultsDashboard from "../components/ResultsDashboard";

import { pricingCatalog } from "../data/pricingCatalog";
import { modelTiers } from "../data/modelTiers";

import { calculateTotalCost } from "../services/costEngine";
import { recommendModels } from "../services/recommendationEngine";
import { calculateMeterlineDiscount } from "../services/meterlineDiscount";

import type { ModelRecommendation } from "../services/recommendationEngine";
import type { CostBreakdown } from "../services/costEngine";

const STORAGE_KEY = "tokentuner-workloads";

const taskOptions = [
  { value: "chat", label: "Chat" },
  { value: "classification", label: "Classification / Extraction" },
  { value: "summarization", label: "Summarisation" },
  { value: "code_generation", label: "Code generation" },
  { value: "rag", label: "RAG / Q&A" },
  { value: "agentic", label: "Agentic / Multi-step" },
];

const qualityOptions = [
  { value: "frontier", label: "Must stay frontier" },
  { value: "good_enough", label: "Good enough is fine" },
  { value: "cheapest", label: "Cheapest that works" },
];

function WorkloadAnalyzer() {
  const [workloads, setWorkloads] = useState<Workload[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      console.error("Unable to restore saved workloads");
    }

    return [createWorkload()];
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [analysisResults, setAnalysisResults] = useState<{
    currentMonthlyCost: number;
    optimizedMonthlyCost: number;
    meterlineMonthlyCost: number;
    recommendations: ModelRecommendation[];
    breakdown: CostBreakdown[];
  } | null>(null);
  const [isSavingReport, setIsSavingReport] = useState(false);
  const [publicReportId, setPublicReportId] = useState("");
  const [shareUrl, setShareUrl] = useState("");
  const [reportError, setReportError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workloads));
  }, [workloads]);

  const updateWorkload = (
    id: string,
    field: keyof Workload,
    value: string | number,
  ) => {
    setWorkloads((previous) =>
      previous.map((workload) =>
        workload.id === id
          ? {
              ...workload,
              [field]: value,
              ...(field === "provider" ? { model: "" } : {}),
            }
          : workload,
      ),
    );
  };

  const addWorkload = () => {
    setWorkloads((previous) => [...previous, createWorkload()]);
  };

  const removeWorkload = (id: string) => {
    setWorkloads((previous) =>
      previous.filter((workload) => workload.id !== id),
    );
  };

  const validateWorkloads = () => {
    const messages: string[] = [];

    if (workloads.length === 0) {
      messages.push("Add at least one workload.");
    }

    workloads.forEach((workload, index) => {
      const label = `Workload ${index + 1}`;

      if (!workload.name.trim())
        messages.push(`${label}: Enter a workload name.`);
      if (!workload.provider) messages.push(`${label}: Select a provider.`);
      if (!workload.model) messages.push(`${label}: Select a model.`);

      if (
        !Number.isSafeInteger(workload.requestsPerMonth) ||
        workload.requestsPerMonth <= 0
      ) {
        messages.push(`${label}: Requests must be a positive whole number.`);
      }

      if (
        !Number.isSafeInteger(workload.inputTokens) ||
        workload.inputTokens < 0
      ) {
        messages.push(
          `${label}: Input tokens must be a non-negative whole number.`,
        );
      }

      if (
        !Number.isSafeInteger(workload.outputTokens) ||
        workload.outputTokens < 0
      ) {
        messages.push(
          `${label}: Output tokens must be a non-negative whole number.`,
        );
      }

      if (workload.inputTokens === 0 && workload.outputTokens === 0) {
        messages.push(`${label}: Input and output tokens cannot both be zero.`);
      }

      if (
        workload.cachedInputPercentage < 0 ||
        workload.cachedInputPercentage > 100
      ) {
        messages.push(
          `${label}: Caching percentage must be between 0 and 100.`,
        );
      }

      if (
        workload.batchEligiblePercentage < 0 ||
        workload.batchEligiblePercentage > 100
      ) {
        messages.push(`${label}: Batch percentage must be between 0 and 100.`);
      }
    });

    setErrors(messages);
    return messages.length === 0;
  };

  
const handleAIConfirmation = (
  extracted: Parameters<
    React.ComponentProps<typeof AIIntake>["onConfirm"]
  >[0],
) => {
  const converted: Workload[] = extracted.map((item) => ({
    id: crypto.randomUUID(),
    name: item.name,
    provider: item.provider!,
    model: item.model!,
    requestsPerMonth: item.requestsPerMonth!,
    inputTokens: item.inputTokens!,
    outputTokens: item.outputTokens!,
    taskType: item.taskType as Workload["taskType"],
    qualityRequirement:
      item.qualityRequirement as Workload["qualityRequirement"],
    cachedInputPercentage: item.cachedInputPercentage!,
    batchEligiblePercentage: item.batchEligiblePercentage!,

    // Required routing defaults
    routingPercentage: 0,
    routingProvider: "",
    routingModel: "",
  }));

  setWorkloads(converted);
  setErrors([]);
  window.scrollTo({ top: 0, behavior: "smooth" });
};


  const handleContinue = () => {
    if (!validateWorkloads()) return;

    try {
      // 1. Calculate current monthly spending.
      const currentSummary = calculateTotalCost(workloads, pricingCatalog);

      // 2. Find eligible alternatives for each workload.
      const allRecommendations: ModelRecommendation[] = [];

      let optimizedMonthlyCost = 0;

      for (const workload of workloads) {
        const currentWorkloadCost = currentSummary.breakdown.find(
          (item) => item.workloadId === workload.id,
        );

        if (!currentWorkloadCost) {
          throw new Error(`Cost calculation missing for ${workload.name}.`);
        }

        const alternatives = recommendModels(
          workload,
          pricingCatalog,
          modelTiers,
          3,
        );

        allRecommendations.push(...alternatives);

        // Keep current model if no cheaper eligible model exists.
        const cheapestAlternative = alternatives[0];

        optimizedMonthlyCost += cheapestAlternative
          ? Math.min(
              currentWorkloadCost.monthlyCost,
              cheapestAlternative.monthlyCost,
            )
          : currentWorkloadCost.monthlyCost;
      }

      // 3. Apply Meterline's illustrative 20% discount.
      const meterline = calculateMeterlineDiscount(optimizedMonthlyCost, 20);

      // 4. Save results for dashboard rendering.
      setAnalysisResults({
        currentMonthlyCost: currentSummary.totalMonthlyCost,
        optimizedMonthlyCost,
        meterlineMonthlyCost: meterline.discountedMonthlyCost,
        recommendations: allRecommendations
          .sort((a, b) => a.monthlyCost - b.monthlyCost)
          .slice(0, 3),
        breakdown: currentSummary.breakdown,
      });

      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    } catch (error) {
      setErrors([
        error instanceof Error
          ? error.message
          : "Unable to calculate workload costs.",
      ]);
    }
  };

  const handleSaveReport = async () => {
    if (!analysisResults) return;

    setIsSavingReport(true);
    setReportError("");
    setShareUrl("");

    try {
      const response = await saveReport({
        workloads: workloads.map((workload) => ({ ...workload })),
        results: {
          currentMonthlyCost: analysisResults.currentMonthlyCost,
          optimizedMonthlyCost: analysisResults.optimizedMonthlyCost,
          meterlineMonthlyCost: analysisResults.meterlineMonthlyCost,
          recommendations: analysisResults.recommendations,
          breakdown: analysisResults.breakdown,
        },
      });

      setShareUrl(response.shareUrl);
setPublicReportId(response.report.public_id);
    } catch (error) {
      console.error("Report saving failed:", error);
      setReportError(
        "Unable to save your report. Please check your connection and try again.",
      );
    } finally {
      setIsSavingReport(false);
    }
  };

  const handleCopyLink = async () => {
    if (!shareUrl) return;

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
      setReportError("Unable to copy the link. Please copy it manually.");
    }
  };

  return (
    <main className="min-h-screen bg-[#08131E] px-4 py-12 text-white sm:px-6">
      <div className="mx-auto max-w-5xl">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#43D6B5]"
        >
          <ArrowLeft size={16} />
          Back to home
        </a>

        <div className="mt-10">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#43D6B5]">
            <Cpu size={17} />
            WORKLOAD CONFIGURATION
          </div>

          <h1 className="mt-4 text-3xl font-bold sm:text-5xl">
            Analyze your AI workload
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Tell us how your applications use AI. We'll analyze your current
            setup and identify potential optimization opportunities.
          </p>
          <div className="mt-10">
            <AIIntake onConfirm={handleAIConfirmation} />
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Your workloads</h2>
            <p className="mt-1 text-sm text-slate-400">
              {workloads.length} workload(s) configured
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#43D6B5]">
            <Save size={15} />
            Auto-saved
          </div>
        </div>

        <div className="mt-6 space-y-6">
          {workloads.map((workload, index) => {
            const selectedProvider = providers.find(
              (provider) => provider.id === workload.provider,
            );

            return (
              <section
                key={workload.id}
                className="rounded-2xl border border-white/10 bg-[#101F2C] p-5 sm:p-7"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <span className="text-xs font-semibold text-[#43D6B5]">
                      WORKLOAD {index + 1}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold">
                      {workload.name || "New workload"}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeWorkload(workload.id)}
                    disabled={workloads.length === 1}
                    aria-label={`Remove workload ${index + 1}`}
                    className="rounded-lg border border-white/10 p-2 text-slate-400 transition hover:border-red-400/40 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Field label="Workload name">
                    <input
                      value={workload.name}
                      onChange={(e) =>
                        updateWorkload(workload.id, "name", e.target.value)
                      }
                      placeholder="e.g. Customer support bot"
                      maxLength={100}
                      className="field-input"
                    />
                  </Field>

                  <Field label="AI provider">
                    <select
                      value={workload.provider}
                      onChange={(e) =>
                        updateWorkload(workload.id, "provider", e.target.value)
                      }
                      className="field-input"
                    >
                      <option value="">Select provider</option>
                      {providers.map((provider) => (
                        <option key={provider.id} value={provider.id}>
                          {provider.name}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Model">
                    <select
                      value={workload.model}
                      onChange={(e) =>
                        updateWorkload(workload.id, "model", e.target.value)
                      }
                      disabled={!selectedProvider}
                      className="field-input disabled:opacity-40"
                    >
                      <option value="">Select model</option>
                      {selectedProvider?.models.map((model) => (
                        <option key={model.id} value={model.id}>
                          {model.name}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Requests per month">
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={workload.requestsPerMonth}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "requestsPerMonth",
                          Number(e.target.value),
                        )
                      }
                      className="field-input"
                    />
                  </Field>

                  <Field label="Average input tokens / request">
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={workload.inputTokens}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "inputTokens",
                          Number(e.target.value),
                        )
                      }
                      className="field-input"
                    />
                  </Field>

                  <Field label="Average output tokens / request">
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={workload.outputTokens}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "outputTokens",
                          Number(e.target.value),
                        )
                      }
                      className="field-input"
                    />
                  </Field>

                  <Field label="Task type">
                    <select
                      value={workload.taskType}
                      onChange={(e) =>
                        updateWorkload(workload.id, "taskType", e.target.value)
                      }
                      className="field-input"
                    >
                      {taskOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Quality requirement">
                    <select
                      value={workload.qualityRequirement}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "qualityRequirement",
                          e.target.value,
                        )
                      }
                      className="field-input"
                    >
                      {qualityOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Repeated input prefix (%)">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={workload.cachedInputPercentage}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "cachedInputPercentage",
                          Number(e.target.value),
                        )
                      }
                      className="field-input"
                    />
                    <p className="text-xs text-slate-500">
                      Share of input tokens that repeat across requests.
                    </p>
                  </Field>

                  <Field label="Batch-eligible requests (%)">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={workload.batchEligiblePercentage}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "batchEligiblePercentage",
                          Number(e.target.value),
                        )
                      }
                      className="field-input"
                    />
                    <p className="text-xs text-slate-500">
                      Requests that can wait up to 24 hours.
                    </p>
                  </Field>
                </div>
              </section>
            );
          })}
        </div>

        <button
          type="button"
          onClick={addWorkload}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#43D6B5]/40 py-4 font-semibold text-[#43D6B5] transition hover:bg-[#43D6B5]/5"
        >
          <Plus size={19} />
          Add another workload
        </button>

        {errors.length > 0 && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-red-400/30 bg-red-400/10 p-5"
          >
            <h3 className="font-semibold text-red-300">
              Please fix the following:
            </h3>
            <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-red-200">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={handleContinue}
            className="flex items-center gap-2 rounded-xl bg-[#43D6B5] px-7 py-4 font-semibold text-[#08131E] transition hover:bg-[#65E8CA]"
          >
            Continue to analysis
            <ArrowRight size={18} />
          </button>
        </div>

        {analysisResults && (
          <>
            <ResultsDashboard
              currentMonthlyCost={analysisResults.currentMonthlyCost}
              optimizedMonthlyCost={analysisResults.optimizedMonthlyCost}
              meterlineMonthlyCost={analysisResults.meterlineMonthlyCost}
              recommendations={analysisResults.recommendations}
              breakdown={analysisResults.breakdown}
              publicReportId={publicReportId || undefined}
            />

            <section className="mt-8 rounded-2xl border border-white/10 bg-[#101F2C] p-6">
              <h2 className="text-xl font-semibold">
                Save and share your analysis
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Generate a public link to revisit and share your cost analysis.
              </p>

              {!shareUrl && (
                <button
                  type="button"
                  onClick={handleSaveReport}
                  disabled={isSavingReport}
                  className="mt-5 rounded-xl bg-[#43D6B5] px-6 py-3 font-semibold text-[#08131E] transition hover:bg-[#65E8CA] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSavingReport ? "Saving report..." : "Save & Share Report"}
                </button>
              )}

              {shareUrl && (
                <div className="mt-5 space-y-3">
                  <p className="text-sm font-medium text-[#43D6B5]">
                    Your report link is ready!
                  </p>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      readOnly
                      value={shareUrl}
                      className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#08131E] px-4 py-3 text-sm text-white"
                    />

                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="rounded-lg bg-[#43D6B5] px-5 py-3 font-semibold text-[#08131E]"
                    >
                      {copied ? "Copied!" : "Copy link"}
                    </button>
                  </div>
                </div>
              )}

              {reportError && (
                <p role="alert" className="mt-4 text-sm text-red-400">
                  {reportError}
                </p>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-slate-300">{label}</label>
      {children}
    </div>
  );
}

export default WorkloadAnalyzer;
