
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, LoaderCircle } from "lucide-react";
import { getPublicReport } from "../services/reportService";
import type { SavedReport } from "../services/reportService";

interface PublicReportResults {
  currentMonthlyCost: number;
  optimizedMonthlyCost: number;
  meterlineMonthlyCost: number;
  recommendations: {
    provider: string;
    modelId: string;
    monthlyCost: number;
    monthlySavings: number;
    savingsPercentage: number;
    qualityTier: string;
    rationale: string;
  }[];
  breakdown: {
    workloadId: string;
    workloadName: string;
    provider: string;
    model: string;
    monthlyCost: number;
    cacheSavings?: number;
    batchSavings?: number;
  }[];
}

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

export default function PublicReport() {
  const { publicId } = useParams<{ publicId: string }>();
  const [report, setReport] = useState<SavedReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadReport() {
      if (!publicId) {
        setError("This report link is invalid.");
        setLoading(false);
        return;
      }

      try {
        const data = await getPublicReport(publicId);
        if (active) setReport(data);
      } catch {
        if (active) {
          setError(
            "This report could not be found. It may have expired or the link may be invalid."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadReport();

    return () => {
      active = false;
    };
  }, [publicId]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#08131E] text-white">
        <div className="flex items-center gap-3 text-slate-300">
          <LoaderCircle className="animate-spin" />
          Loading report...
        </div>
      </main>
    );
  }

  if (error || !report) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#08131E] px-4 text-white">
        <div className="max-w-md rounded-2xl border border-white/10 bg-[#101F2C] p-8 text-center">
          <h1 className="text-2xl font-bold">Report unavailable</h1>
          <p className="mt-3 text-slate-400">
            {error || "We couldn't load this report."}
          </p>
          <Link
            to="/analyzer"
            className="mt-6 inline-block rounded-xl bg-[#43D6B5] px-5 py-3 font-semibold text-[#08131E]"
          >
            Create a new analysis
          </Link>
        </div>
      </main>
    );
  }

  const results = report.results as unknown as PublicReportResults;

  const validMoney = (value: unknown): value is number =>
    typeof value === "number" && Number.isFinite(value);

  const current = validMoney(results.currentMonthlyCost)
    ? results.currentMonthlyCost
    : 0;
  const optimized = validMoney(results.optimizedMonthlyCost)
    ? results.optimizedMonthlyCost
    : 0;
  const meterline = validMoney(results.meterlineMonthlyCost)
    ? results.meterlineMonthlyCost
    : 0;

  const annualSavings = Math.max(0, current - optimized) * 12;

  return (
    <main className="min-h-screen bg-[#08131E] px-4 py-10 text-white sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#43D6B5]"
        >
          <ArrowLeft size={16} />
          TokenTuner home
        </Link>

        <header className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#43D6B5]">
            Shared cost analysis
          </p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            AI workload cost report
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Created {new Date(report.created_at).toLocaleDateString()}
          </p>
        </header>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <Metric label="Current monthly cost" value={money(current)} />
          <Metric label="Optimized monthly cost" value={money(optimized)} />
          <Metric label="Meterline estimate" value={money(meterline)} />
        </section>

        <section className="mt-5 rounded-2xl border border-white/10 bg-[#101F2C] p-6">
          <p className="text-sm text-slate-400">
            Potential annual savings before the Meterline offer
          </p>
          <p className="mt-2 text-3xl font-bold text-[#43D6B5]">
            {money(annualSavings)}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Estimates are based on the workload assumptions supplied when this
            report was created. Actual costs depend on usage and provider pricing.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Workload breakdown</h2>
          <div className="mt-4 space-y-3">
            {(results.breakdown || []).map((item) => (
              <div
                key={item.workloadId}
                className="rounded-xl border border-white/10 bg-[#101F2C] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">
                      {item.workloadName || "Workload"}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {item.provider} · {item.model}
                    </p>
                  </div>
                  <p className="font-semibold text-[#43D6B5]">
                    {money(item.monthlyCost)}
                    <span className="text-xs text-slate-400"> / month</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Recommended alternatives</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {(results.recommendations || []).map((item, index) => (
              <article
                key={`${item.provider}-${item.modelId}-${index}`}
                className="rounded-xl border border-white/10 bg-[#101F2C] p-5"
              >
                <p className="text-xs uppercase text-[#43D6B5]">
                  {item.qualityTier} tier
                </p>
                <h3 className="mt-2 font-semibold">{item.modelId}</h3>
                <p className="mt-1 text-sm text-slate-400">
                  {item.provider}
                </p>
                <p className="mt-4 text-lg font-bold">
                  {money(item.monthlyCost)}
                  <span className="text-xs font-normal text-slate-400">
                    {" "} / month
                  </span>
                </p>
                <p className="mt-2 text-sm text-[#43D6B5]">
                  Potential savings: {money(item.monthlySavings)}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {item.rationale}
                </p>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-12 border-t border-white/10 py-8 text-center">
          <p className="text-sm text-slate-400">
            Created with TokenTuner · LLM Cost Optimizer
          </p>
          <Link
            to="/analyzer"
            className="mt-4 inline-block font-semibold text-[#43D6B5] hover:underline"
          >
            Analyze your own workload
          </Link>
        </footer>
      </div>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101F2C] p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-3 text-2xl font-bold">{value}</p>
    </div>
  );
}
