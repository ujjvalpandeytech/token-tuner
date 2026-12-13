
import { useState } from "react";
import { Sparkles, Loader2, AlertCircle, CheckCircle2, Pencil } from "lucide-react";
import { extractWorkloads } from "../services/intakeService";
import { providers } from "../data/modelCatalog";

interface ExtractedWorkload {
  name: string;
  provider: string | null;
  model: string | null;
  requestsPerMonth: number | null;
  inputTokens: number | null;
  outputTokens: number | null;
  taskType: string | null;
  qualityRequirement: string | null;
  cachedInputPercentage: number | null;
  batchEligiblePercentage: number | null;
  inferredFields: string[];
}

interface Props {
  onConfirm: (workloads: ExtractedWorkload[]) => void;
}

const fields = [
  ["name", "Workload name"],
  ["provider", "Provider"],
  ["model", "Model"],
  ["requestsPerMonth", "Requests/month"],
  ["inputTokens", "Input tokens"],
  ["outputTokens", "Output tokens"],
  ["taskType", "Task type"],
  ["qualityRequirement", "Quality requirement"],
  ["cachedInputPercentage", "Repeated input prefix (%)"],
  ["batchEligiblePercentage", "Batch-eligible requests (%)"],
] as const;

function AIIntake({ onConfirm }: Props) {
  const [description, setDescription] = useState("");
  const [workloads, setWorkloads] = useState<ExtractedWorkload[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const updateField = (
    index: number,
    field: keyof ExtractedWorkload,
    value: string | number | null
  ) => {
    setWorkloads((previous) =>
      previous.map((item, i) =>
        i === index
          ? { ...item, [field]: value }
          : item
      )
    );
    setConfirmed(false);
  };

  const handleExtract = async () => {
    setError("");
    setWorkloads([]);
    setConfirmed(false);

    if (description.trim().length < 15) {
      setError("Please describe your workload in at least 15 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await extractWorkloads(description);

      if (!response.success || !response.data?.workloads) {
        throw new Error("Invalid AI response");
      }

      setWorkloads(response.data.workloads);
    } catch {
      setError(
        "AI extraction failed. Please use the manual workload form instead."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = () => {
    for (const workload of workloads) {
      const numericFields = [
        workload.requestsPerMonth,
        workload.inputTokens,
        workload.outputTokens,
        workload.cachedInputPercentage,
        workload.batchEligiblePercentage,
      ];

      if (
        !workload.name.trim() ||
        !workload.provider ||
        !workload.model ||
        numericFields.some((value) => value === null) ||
        workload.taskType === null ||
        workload.qualityRequirement === null
      ) {
        setError(
          "Please complete every missing field before confirming."
        );
        return;
      }

      if (
        workload.requestsPerMonth! <= 0 ||
        workload.cachedInputPercentage! > 100 ||
        workload.batchEligiblePercentage! > 100
      ) {
        setError("Please check your request volume and percentages.");
        return;
      }

      if (
        !Number.isInteger(workload.requestsPerMonth) ||
        !Number.isInteger(workload.inputTokens) ||
        !Number.isInteger(workload.outputTokens)
      ) {
        setError("Request and token counts must be whole numbers.");
        return;
      }
    }

    setError("");
    onConfirm(workloads);
    setConfirmed(true);
  };

  const formatValue = (value: unknown) =>
    value === null || value === undefined ? "" : String(value);

  return (
    <section className="rounded-2xl border border-[#43D6B5]/20 bg-[#101F2C] p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#43D6B5]/10 text-[#43D6B5]">
          <Sparkles size={22} />
        </div>
        <div>
          <h2 className="font-semibold">Describe your workload with AI</h2>
          <p className="mt-1 text-xs text-slate-400">
            Let AI extract your workload details.
          </p>
        </div>
      </div>

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        maxLength={5000}
        rows={5}
        placeholder="We run a support chatbot with 40,000 monthly requests..."
        className="mt-6 w-full rounded-xl border border-white/10 bg-[#162937] p-4 text-sm leading-7 text-white outline-none focus:border-[#43D6B5]"
      />

      <div className="mt-2 text-right text-xs text-slate-500">
        {description.length}/5000
      </div>

      <button
        type="button"
        disabled={loading}
        onClick={handleExtract}
        className="mt-4 flex items-center gap-2 rounded-xl bg-[#43D6B5] px-6 py-3 font-semibold text-[#08131E] disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader2 size={17} className="animate-spin" />
            Extracting...
          </>
        ) : (
          <>
            <Sparkles size={17} />
            Extract with AI
          </>
        )}
      </button>

      {error && (
        <div role="alert" className="mt-5 flex gap-2 text-sm text-red-300">
          <AlertCircle size={17} />
          {error}
        </div>
      )}

      {workloads.length > 0 && (
        <div className="mt-8 space-y-6">
          <div>
            <h3 className="text-lg font-semibold">
              Review extracted workloads
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Edit missing or inferred information before confirming.
            </p>
          </div>

          {workloads.map((workload, index) => (
            <div
              key={index}
              className="rounded-xl border border-white/10 bg-[#162937] p-5"
            >
              <div className="mb-5 flex items-center justify-between">
                <h4 className="font-semibold">
                  Workload {index + 1}
                </h4>
                <Pencil size={16} className="text-[#43D6B5]" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {fields.map(([field, label]) => {
                  const value = workload[field];
                  const inferred = workload.inferredFields.includes(field);

                  const commonLabel = (
                    <label className="mb-2 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
                      {label}
                      {inferred && (
                        <span className="rounded bg-amber-400/10 px-2 py-1 text-[10px] text-amber-300">
                          Inferred
                        </span>
                      )}
                      {value === null && (
                        <span className="rounded bg-red-400/10 px-2 py-1 text-[10px] text-red-300">
                          Required
                        </span>
                      )}
                    </label>
                  );

                  if (field === "provider") {
                    return (
                      <div key={field}>
                        {commonLabel}
                        <select
                          value={formatValue(value)}
                          onChange={(e) =>
                            updateField(index, "provider", e.target.value || null)
                          }
                          className="field-input"
                        >
                          <option value="">Select provider</option>
                          {providers.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  }

                  if (field === "model") {
                    const provider = providers.find(
                      (p) => p.id === workload.provider
                    );

                    return (
                      <div key={field}>
                        {commonLabel}
                        <select
                          value={formatValue(value)}
                          onChange={(e) =>
                            updateField(index, "model", e.target.value || null)
                          }
                          disabled={!provider}
                          className="field-input"
                        >
                          <option value="">Select model</option>
                          {provider?.models.map((model) => (
                            <option key={model.id} value={model.id}>
                              {model.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  }

                  if (field === "taskType" || field === "qualityRequirement") {
                    const options =
                      field === "taskType"
                        ? [
                            ["chat", "Chat"],
                            ["classification", "Classification / Extraction"],
                            ["summarization", "Summarisation"],
                            ["code_generation", "Code generation"],
                            ["rag", "RAG / Q&A"],
                            ["agentic", "Agentic / Multi-step"],
                          ]
                        : [
                            ["frontier", "Must stay frontier"],
                            ["good_enough", "Good enough is fine"],
                            ["cheapest", "Cheapest that works"],
                          ];

                    return (
                      <div key={field}>
                        {commonLabel}
                        <select
                          value={formatValue(value)}
                          onChange={(e) =>
                            updateField(index, field, e.target.value || null)
                          }
                          className="field-input"
                        >
                          <option value="">Select option</option>
                          {options.map(([v, name]) => (
                            <option key={v} value={v}>
                              {name}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  }

                  return (
                    <div key={field}>
                      {commonLabel}
                      <input
                        type={
                          field === "name" ? "text" : "number"
                        }
                        min={field === "name" ? undefined : 0}
                        max={
                          field.includes("Percentage") ? 100 : undefined
                        }
                        value={formatValue(value)}
                        onChange={(e) => {
                          const nextValue =
                            field === "name"
                              ? e.target.value
                              : e.target.value === ""
                                ? null
                                : Number(e.target.value);

                          updateField(index, field, nextValue);
                        }}
                        className="field-input"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={handleConfirm}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#43D6B5] py-4 font-semibold text-[#08131E]"
          >
            <CheckCircle2 size={18} />
            Confirm reviewed workloads
          </button>

          {confirmed && (
            <p className="text-sm text-[#43D6B5]">
              Workloads confirmed successfully.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

export default AIIntake;
