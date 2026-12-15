import type { ReactNode } from "react";
import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  TrendingDown,
  Wallet,
  PiggyBank,
  Sparkles,
} from "lucide-react";

import type { ModelRecommendation } from "../services/recommendationEngine";
import type { CostBreakdown } from "../services/costEngine";
import { submitLead } from "../services/leadService";

interface ResultsDashboardProps {
  currentMonthlyCost: number;
  optimizedMonthlyCost: number;
  meterlineMonthlyCost: number;
  recommendations: ModelRecommendation[];
  breakdown: CostBreakdown[];
  publicReportId?: string;
}
const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

export default function ResultsDashboard(
  
  { currentMonthlyCost,
  optimizedMonthlyCost,
  meterlineMonthlyCost,
  recommendations,
  breakdown,
   publicReportId,
}: ResultsDashboardProps) {
const [email, setEmail] = useState("");
const [leadLoading, setLeadLoading] = useState(false);
const [leadMessage, setLeadMessage] = useState("");
const [leadError, setLeadError] = useState("");


const handleLeadSubmit = async (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  setLeadLoading(true);
  setLeadMessage("");
  setLeadError("");

  try {
    const result = await submitLead(email, publicReportId);

    setLeadMessage(result.message || "Email registered successfully.");
    setEmail("");
  } catch (error) {
    console.error("Lead submission failed:", error);
    setLeadError("Unable to submit your email. Please try again.");
  } finally {
    setLeadLoading(false);
  }
};


  const monthlySavings = currentMonthlyCost - optimizedMonthlyCost;

  const annualSavings = monthlySavings * 12;

  const savingsPercentage =
    currentMonthlyCost > 0 ? (monthlySavings / currentMonthlyCost) * 100 : 0;

  const meterlineSavings = optimizedMonthlyCost - meterlineMonthlyCost;

  const totalSavingsWithMeterline = currentMonthlyCost - meterlineMonthlyCost;

  const totalCacheSavings = breakdown.reduce(
    (total, item) => total + item.cacheSavings,
    0,
  );





  const totalBatchSavings = breakdown.reduce(
    (total, item) => total + item.batchSavings,
    0,
  );

  // Current vs optimized difference represents the
  // additional savings from switching models.
  const modelSwitchingSavings = Math.max(
    0,
    currentMonthlyCost - optimizedMonthlyCost,
  );

  const savingsLevers = [
    {
      name: "Model switching",
      amount: modelSwitchingSavings,
    },
    {
      name: "Prompt caching",
      amount: totalCacheSavings,
    },
    {
      name: "Batch processing",
      amount: totalBatchSavings,
    },
    {
      name: "Meterline discount",
      amount: Math.max(0, meterlineSavings),
    },
  ];

  const hasHighSavings = totalSavingsWithMeterline >= 1000;
  const hasLowSavings = currentMonthlyCost < 50;

  const chartData = [
    {
      name: "Current spend",
      amount: currentMonthlyCost,
    },
    {
      name: "Optimized spend",
      amount: optimizedMonthlyCost,
    },
    {
      name: "With Meterline",
      amount: meterlineMonthlyCost,
    },
  ];

  return (
    <main className="mt-12 space-y-8 text-white">
      <div>
        <div className="flex items-center gap-2 text-sm font-semibold text-[#43D6B5]">
          <Sparkles size={17} />
          ANALYSIS RESULTS
        </div>

        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
          Your AI cost optimization report
        </h2>

        <p className="mt-3 text-slate-400">
          Compare your current spending with potential model optimization and
          Meterline savings.
        </p>
      </div>

      {/* Main metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <MetricCard
          title="Current monthly spend"
          value={money(currentMonthlyCost)}
          icon={<Wallet size={20} />}
        />

        <MetricCard
          title="Optimized monthly spend"
          value={money(optimizedMonthlyCost)}
          icon={<TrendingDown size={20} />}
        />

        <MetricCard
          title="Potential monthly savings"
          value={money(monthlySavings)}
          icon={<PiggyBank size={20} />}
          highlight
        />
      </div>

      {/* Savings summary */}
      <section className="rounded-2xl border border-[#43D6B5]/30 bg-[#43D6B5]/5 p-6 sm:p-8">
        <p className="text-sm font-medium text-[#43D6B5]">
          ESTIMATED ANNUAL SAVINGS
        </p>

        <h3 className="mt-3 text-4xl font-bold sm:text-5xl">
          {money(annualSavings)}
        </h3>

        <p className="mt-3 text-sm text-slate-300">
          {savingsPercentage.toFixed(1)}% potential reduction through model and
          workload optimization.
        </p>
      </section>


<section className="rounded-2xl border border-white/10 bg-[#101F2C] p-6 sm:p-8">
  <div className="flex items-center gap-2 text-[#43D6B5]">
    <Sparkles size={18} />
    <span className="text-sm font-semibold">
      GET YOUR OPTIMIZATION UPDATES
    </span>
  </div>

  <h3 className="mt-4 text-2xl font-bold">
    Stay informed about AI pricing opportunities.
  </h3>

  <p className="mt-2 text-sm leading-6 text-slate-400">
    Register your email to receive updates about your analysis
    and potential AI cost-saving opportunities.
  </p>

  <form
    onSubmit={handleLeadSubmit}
    className="mt-6 flex flex-col gap-3 sm:flex-row"
  >
    <input
      type="email"
      required
      maxLength={254}
      value={email}
      onChange={(event) => setEmail(event.target.value)}
      placeholder="Enter your email address"
      autoComplete="email"
      className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#08131E] px-4 py-3 text-white outline-none focus:border-[#43D6B5]"
    />

    <button
      type="submit"
      disabled={leadLoading}
      className="rounded-xl bg-[#43D6B5] px-6 py-3 font-semibold text-[#08131E] transition hover:bg-[#65E8CA] disabled:cursor-not-allowed disabled:opacity-50"
    >
      {leadLoading ? "Submitting..." : "Get updates"}
    </button>
  </form>

  {leadMessage && (
    <p role="status" className="mt-3 text-sm text-[#43D6B5]">
      {leadMessage}
    </p>
  )}

  {leadError && (
    <p role="alert" className="mt-3 text-sm text-red-400">
      {leadError}
    </p>
  )}

  <p className="mt-4 text-xs text-slate-500">
    Your email is stored separately from your public report.
    You can request removal of your information.
  </p>
</section>


      {/* Cost comparison chart */}
      <section className="rounded-2xl border border-white/10 bg-[#101F2C] p-5 sm:p-7">
        <h3 className="text-xl font-semibold">Monthly cost comparison</h3>

        <p className="mt-2 text-sm text-slate-400">
          Illustrates current, optimized and Meterline pricing.
        </p>

        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#263746" />

              <XAxis dataKey="name" stroke="#94A3B8" tick={{ fontSize: 11 }} />

              <YAxis stroke="#94A3B8" tick={{ fontSize: 11 }} />

              <Tooltip
                formatter={(value) => money(Number(value))}
                contentStyle={{
                  backgroundColor: "#101F2C",
                  border: "1px solid #334155",
                  borderRadius: "12px",
                }}
              />

              <Bar dataKey="amount" fill="#43D6B5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Savings contribution chart */}
      <section className="rounded-2xl border border-white/10 bg-[#101F2C] p-5 sm:p-7">
        <h3 className="text-xl font-semibold">Where your savings come from</h3>

        <p className="mt-2 text-sm text-slate-400">
          Estimated contribution from each optimization strategy. Model
          switching is calculated separately from caching and batching.
        </p>

        <div className="mt-6 space-y-5">
          {savingsLevers.map((lever) => (
            <div key={lever.name}>
              <div className="mb-2 flex justify-between gap-3 text-sm">
                <span className="text-slate-300">{lever.name}</span>
                <span className="font-semibold text-[#43D6B5]">
                  {money(lever.amount)}
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-700">
                <div
                  className="h-full rounded-full bg-[#43D6B5]"
                  style={{
                    width: `${
                      totalSavingsWithMeterline > 0
                        ? Math.min(
                            100,
                            (lever.amount / totalSavingsWithMeterline) * 100,
                          )
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Meterline offer */}
      <section className="rounded-2xl border border-[#43D6B5]/30 bg-[#101F2C] p-6 sm:p-8">
        <div className="flex items-center gap-2 text-[#43D6B5]">
          <Sparkles size={19} />
          <span className="font-semibold">METERLINE OPTIMIZATION</span>
        </div>

        <h3 className="mt-4 text-2xl font-bold">Save more with Meterline</h3>

        <p className="mt-3 text-slate-400">
          Illustrative 20% discount applied to eligible optimized API spend.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-slate-400">
              Additional monthly discount
            </p>
            <p className="mt-2 text-2xl font-bold text-[#43D6B5]">
              {money(meterlineSavings)}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-400">
              Total monthly spend with Meterline
            </p>
            <p className="mt-2 text-2xl font-bold">
              {money(meterlineMonthlyCost)}
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm text-slate-400">
          Total monthly savings including Meterline:{" "}
          {money(totalSavingsWithMeterline)}
        </p>
      </section>

      {/* Savings-based messaging */}
      {hasHighSavings ? (
        <section className="rounded-2xl border border-[#43D6B5]/40 bg-[#43D6B5]/5 p-6">
          <p className="text-sm font-semibold text-[#43D6B5]">
            HIGH SAVINGS OPPORTUNITY
          </p>
          <h3 className="mt-2 text-2xl font-bold">
            Your workload could save over $1,000/month.
          </h3>
          <p className="mt-3 text-sm text-slate-300">
            Explore Meterline to understand how these optimization opportunities
            could work for your business.
          </p>
        </section>
      ) : hasLowSavings ? (
        <section className="rounded-2xl border border-white/10 bg-[#101F2C] p-6">
          <h3 className="text-xl font-semibold">
            Your current AI spend is already relatively low.
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            Large savings may not be available at your current usage. Monitor
            pricing changes as your workload grows.
          </p>
        </section>
      ) : null}

      {/* Model recommendations */}
      <section>
        <h3 className="text-xl font-semibold">
          Recommended alternative models
        </h3>

        <div className="mt-5 space-y-4">
          {recommendations.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-[#101F2C] p-6 text-slate-400">
              No cheaper eligible alternatives were found for this workload.
            </div>
          ) : (
            recommendations.slice(0, 3).map((item) => (
              <div
                key={`${item.provider}-${item.modelId}`}
                className="rounded-xl border border-white/10 bg-[#101F2C] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{item.modelId}</p>
                    <p className="mt-1 text-sm text-slate-400">
                      {item.provider} · {item.qualityTier}
                    </p>
                  </div>

                  <p className="font-semibold text-[#43D6B5]">
                    {money(item.monthlyCost)}/mo
                  </p>
                </div>

                <p className="mt-3 text-sm text-slate-400">{item.rationale}</p>

                <p className="mt-3 text-sm text-[#43D6B5]">
                  Potential savings: {money(item.monthlySavings)} (
                  {item.savingsPercentage.toFixed(1)}%)
                </p>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Workload breakdown */}
      <section>
        <h3 className="text-xl font-semibold">Workload cost breakdown</h3>

        <div className="mt-5 space-y-3">
          {breakdown.map((item) => (
            <div
              key={item.workloadId}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#101F2C] p-5"
            >
              <div>
                <p className="font-semibold">{item.workloadName}</p>
                <p className="mt-1 text-sm text-slate-400">
                  {item.provider} · {item.model}
                </p>
              </div>

              <p className="font-semibold">{money(item.monthlyCost)}/mo</p>
            </div>
          ))}
        </div>
      </section>

      <p className="text-xs leading-6 text-slate-500">
        Estimates are based on the supplied workload and configured pricing
        data. Actual costs may vary with provider pricing, model availability,
        usage patterns and eligibility.
      </p>
    </main>
  );
}

function MetricCard({
  title,
  value,
  icon,
  highlight = false,
}: {
  title: string;
  value: string;
  icon: ReactNode;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        highlight
          ? "border-[#43D6B5]/40 bg-[#43D6B5]/5"
          : "border-white/10 bg-[#101F2C]"
      }`}
    >
      <div className="flex items-center justify-between text-slate-400">
        <span className="text-sm">{title}</span>
        {icon}
      </div>

      <p className="mt-5 text-2xl font-bold sm:text-3xl">{value}</p>
    </div>
  );
}
