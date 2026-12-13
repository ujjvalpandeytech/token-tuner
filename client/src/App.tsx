
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Check,
  ChevronRight,
  CircleDollarSign,
  Cpu,
  Database,
  GitBranch,
  Layers3,
  Menu,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

const providers = [
  "OpenAI",
  "Anthropic",
  "Google Gemini",
  "Mistral",
  "DeepSeek",
  "Groq / Llama",
];

const benefits = [
  {
    icon: CircleDollarSign,
    title: "Find cheaper models",
    description:
      "Discover lower-cost models that can handle your workload without unnecessarily paying frontier-model prices.",
  },
  {
    icon: GitBranch,
    title: "Optimize model routing",
    description:
      "Route simpler requests to smaller models while keeping demanding tasks on more capable models.",
  },
  {
    icon: BarChart3,
    title: "Understand your spending",
    description:
      "See transparent cost breakdowns and understand exactly where your potential savings come from.",
  },
];

const steps = [
  {
    number: "01",
    title: "Describe your workload",
    description:
      "Enter your models, request volumes, token usage and quality requirements.",
  },
  {
    number: "02",
    title: "Analyze your costs",
    description:
      "Our optimizer evaluates model pricing, caching, batch processing and routing.",
  },
  {
    number: "03",
    title: "Discover opportunities",
    description:
      "Get recommendations, cost comparisons and a shareable optimization report.",
  },
];

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#08131E] text-white">
      {/* Navbar */}
      <header className="relative z-20 border-b border-white/[0.08]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#43D6B5] text-[#08131E]">
              <Zap size={21} fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Token<span className="text-[#43D6B5]">Tuner</span>
            </span>
          </a>

          <div className="hidden items-center gap-9 text-sm text-slate-300 md:flex">
            <a href="#features" className="transition hover:text-[#43D6B5]">
              Features
            </a>
            <a href="#how-it-works" className="transition hover:text-[#43D6B5]">
              How it works
            </a>
            <a href="#providers" className="transition hover:text-[#43D6B5]">
              Providers
            </a>
          </div>

          <a
            href="#how-it-works"
            className="hidden items-center gap-2 rounded-lg bg-[#43D6B5] px-5 py-2.5 text-sm font-semibold text-[#08131E] transition hover:bg-[#65E8CA] sm:flex"
          >
            Get started <ArrowUpRight size={16} />
          </a>

          <button
            className="rounded-lg border border-white/10 p-2 text-white md:hidden"
            aria-label="Open navigation"
            onClick={() =>
              document.getElementById("mobile-nav")?.classList.toggle("hidden")
            }
          >
            <Menu size={21} />
          </button>
        </nav>

        <div id="mobile-nav" className="hidden border-t border-white/10 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4 text-sm text-slate-300">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="#providers">Providers</a>
            <a href="#how-it-works" className="font-semibold text-[#43D6B5]">
              Get started →
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative px-6 pb-24 pt-24 lg:px-8 lg:pb-32 lg:pt-32">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#0C9D83]/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#43D6B5]/20 bg-[#43D6B5]/10 px-4 py-2 text-xs font-medium text-[#43D6B5]">
              <Sparkles size={14} />
              Intelligent LLM cost optimization
            </div>

            <h1 className="max-w-2xl text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
              Spend less on AI.
              <span className="mt-2 block text-[#43D6B5]">
                Get the same quality.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Find smarter, cheaper ways to run your AI workloads. Compare
              models, uncover hidden savings and optimize your LLM spending
              with confidence.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="/analyzer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#43D6B5] px-7 py-4 font-semibold text-[#08131E] transition hover:-translate-y-1 hover:bg-[#65E8CA]"
              >
                Analyze my LLM costs <ArrowRight size={18} />
              </a>

              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-7 py-4 font-medium text-white transition hover:border-[#43D6B5]/50"
              >
                Explore features
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <Check size={16} className="text-[#43D6B5]" />
                Free to use
              </span>
              <span className="flex items-center gap-2">
                <Check size={16} className="text-[#43D6B5]" />
                No login required
              </span>
              <span className="flex items-center gap-2">
                <Check size={16} className="text-[#43D6B5]" />
                Transparent estimates
              </span>
            </div>
          </div>

          {/* Product preview */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-3xl bg-[#43D6B5]/10 blur-3xl" />

            <div className="relative rounded-2xl border border-white/10 bg-[#101F2C] p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm font-semibold">Optimization preview</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Illustrative example
                  </p>
                </div>
                <span className="rounded-full bg-[#43D6B5]/10 px-3 py-1.5 text-xs text-[#43D6B5]">
                  Sample data
                </span>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-[#162937] p-4">
                  <p className="text-xs text-slate-400">Current monthly spend</p>
                  <p className="mt-3 text-2xl font-bold">$2,500</p>
                </div>
                <div className="rounded-xl border border-[#43D6B5]/20 bg-[#43D6B5]/[0.07] p-4">
                  <p className="text-xs text-slate-400">Optimized estimate</p>
                  <p className="mt-3 text-2xl font-bold text-[#43D6B5]">
                    $1,600
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-white/10 bg-[#162937] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">
                    Illustrative savings
                  </span>
                  <span className="text-lg font-bold text-[#43D6B5]">
                    $900/mo
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {[
                    { label: "Model downgrade", value: 45 },
                    { label: "Prompt caching", value: 25 },
                    { label: "Batch processing", value: 20 },
                    { label: "Smart routing", value: 10 },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex justify-between text-xs">
                        <span className="text-slate-300">{item.label}</span>
                        <span className="text-slate-500">{item.value}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-[#43D6B5]"
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/10 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#43D6B5]/10 text-[#43D6B5]">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Data-driven decisions</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Every recommendation backed by pricing data.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Provider strip */}
      <section id="providers" className="border-y border-white/[0.08] bg-[#0D1B27] px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Compare models across leading AI providers
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-5">
            {providers.map((provider) => (
              <span
                key={provider}
                className="text-sm font-semibold text-slate-300 transition hover:text-[#43D6B5]"
              >
                {provider}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#43D6B5]">
              Why TokenTuner
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
              Make every AI token count.
            </h2>
            <p className="mt-5 leading-8 text-slate-400">
              Your most expensive model isn't always the right model.
              Understand your workload and find practical ways to reduce
              unnecessary spending.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-white/10 bg-[#101F2C] p-7 transition hover:-translate-y-1 hover:border-[#43D6B5]/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#43D6B5]/10 text-[#43D6B5]">
                  <Icon size={24} />
                </div>
                <h3 className="mt-7 text-xl font-semibold">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {description}
                </p>
                <div className="mt-7 flex items-center gap-2 text-sm font-medium text-[#43D6B5]">
                  Smarter AI spending <ChevronRight size={16} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-[#0D1B27] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#43D6B5]">
              Simple process
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
              Three steps to smarter spending.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-8 text-slate-400">
              From understanding your workload to discovering cost-saving
              opportunities, get a clear picture of your AI expenses.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="relative text-center">
                <span className="text-5xl font-bold text-[#43D6B5]/20">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
                <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#43D6B5]/20 bg-gradient-to-br from-[#123A3B] to-[#102131] px-7 py-16 text-center sm:px-16">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#43D6B5] text-[#08131E]">
            <Sparkles size={27} />
          </div>
          <h2 className="mt-7 text-3xl font-bold sm:text-5xl">
            Your AI bill deserves a second look.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-8 text-slate-300">
            Understand your LLM spending and discover opportunities to
            optimize your workload.
          </p>
          <a
            href="#how-it-works"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-[#43D6B5] px-7 py-4 font-semibold text-[#08131E] transition hover:bg-[#65E8CA]"
          >
            Start optimizing <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Zap size={19} className="text-[#43D6B5]" />
            <span className="font-bold">
              Token<span className="text-[#43D6B5]">Tuner</span>
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Built for smarter and more efficient AI workloads.
          </p>
          <p className="text-xs text-slate-500">
            © 2026 TokenTuner
          </p>
        </div>
      </footer>
    </main>
  );
}

export default App;
